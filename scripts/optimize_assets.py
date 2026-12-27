#!/usr/bin/env python3
"""
DramaRead Asset Compression & Budget Auditor
--------------------------------------------
Enforces strict web & PWA size budgets for both artwork (WebP) and pre-rendered
voice tracks (Opus 24-32kbps) before publishing to GitHub Pages.

Usage:
  python3 scripts/optimize_assets.py --check           # CI / pre-push size audit
  python3 scripts/optimize_assets.py --compress-audio <in_dir> <out_dir>
"""

import argparse
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "assets"

# Strict size budgets (KB)
MAX_STAGE_KB = 150          # 3:4 WebP stage/CG (768x1024 target <= 140KB)
MAX_SCREENSHOT_KB = 160     # Wide PWA manifest WebP screenshot (1280x720)
MAX_PORTRAIT_KB = 20        # 1:1 WebP character emotion portrait (256x256 <= 12KB)
MAX_ICON_KB = 180           # PNG PWA icon
MAX_AUDIO_CLIP_KB = 95      # Single dialogue/narration clip (24kbps AAC .m4a or Opus)
MAX_CHAPTER_AUDIO_KB = 2200 # Full chapter lazy-loaded voice bundle (~2.1MB hard cap)


def resolve_chapter_key(path: Path) -> str:
    for part in path.parts:
        if re.match(r"^ch\d+$", part, re.IGNORECASE):
            return part.lower()
    return path.parent.name


def check_budgets() -> int:
    errors = []
    totals = {"images_kb": 0.0, "icons_kb": 0.0, "audio_kb": 0.0}
    chapter_audio = {}

    for path in sorted(ASSETS_DIR.rglob("*")):
        if not path.is_file():
            continue
        rel = path.relative_to(ROOT)
        kb = path.stat().st_size / 1024.0
        ext = path.suffix.lower()

        if "icons" in path.parts:
            totals["icons_kb"] += kb
            if kb > MAX_ICON_KB:
                errors.append(f"Icon exceeds {MAX_ICON_KB}KB: {rel} ({kb:.1f}KB)")
        elif ext in {".webp", ".jpg", ".jpeg", ".png"}:
            totals["images_kb"] += kb
            if ext in {".jpg", ".jpeg", ".png"}:
                errors.append(f"Uncompressed non-WebP scene/portrait image: {rel} ({kb:.1f}KB) — convert to WebP!")
            name = path.name
            is_screenshot = "screenshots" in path.parts
            is_stage = name.startswith(("bg_", "cg_"))
            limit = MAX_SCREENSHOT_KB if is_screenshot else (MAX_STAGE_KB if is_stage else MAX_PORTRAIT_KB)
            if kb > limit:
                errors.append(f"Image exceeds {limit}KB budget: {rel} ({kb:.1f}KB)")
        elif ext in {".m4a", ".opus", ".ogg", ".webm", ".mp3", ".wav"}:
            totals["audio_kb"] += kb
            if ext in {".wav", ".mp3"}:
                errors.append(f"Uncompressed/heavy audio format: {rel} ({kb:.1f}KB) — transcode to 24kbps AAC (.m4a) or Opus!")
            if kb > MAX_AUDIO_CLIP_KB:
                errors.append(f"Audio clip exceeds {MAX_AUDIO_CLIP_KB}KB: {rel} ({kb:.1f}KB)")
            ch = resolve_chapter_key(path)
            chapter_audio[ch] = chapter_audio.get(ch, 0.0) + kb

    for ch, total_kb in sorted(chapter_audio.items()):
        if total_kb > MAX_CHAPTER_AUDIO_KB:
            errors.append(f"Chapter '{ch}' audio bundle exceeds {MAX_CHAPTER_AUDIO_KB}KB ({total_kb:.1f}KB)")

    print("=== DramaRead Asset Budget Report ===")
    print(f"  Chapter WebP artwork : {totals['images_kb']:.1f} KB")
    print(f"  PWA icon suite       : {totals['icons_kb']:.1f} KB")
    print(f"  Pre-rendered audio   : {totals['audio_kb']:.1f} KB")
    if chapter_audio:
        breakdown = ", ".join(f"{ch}={kb:.0f}KB" for ch, kb in sorted(chapter_audio.items()))
        print(f"    per-chapter audio  : {breakdown}")
    print(f"  Total assets payload : {sum(totals.values()):.1f} KB")

    if errors:
        print("\n[FAIL] Budget violations detected:")
        for e in errors:
            print("  -", e)
        return 1

    print("\n[PASS] All image, icon, and audio assets are within PWA & Pages budgets.")
    return 0


def compress_audio_dir(src_dir: Path, out_dir: Path, bitrate: str = "24k", fmt: str = "m4a") -> int:
    if not shutil.which("ffmpeg"):
        print("Error: ffmpeg is required for audio transcoding.", file=sys.stderr)
        return 1
    out_dir.mkdir(parents=True, exist_ok=True)
    count = 0
    for src in sorted(src_dir.glob("*")):
        if src.suffix.lower() not in {".wav", ".mp3", ".flac", ".m4a", ".ogg"}:
            continue
        ext = ".opus" if fmt == "opus" else ".m4a"
        dst = out_dir / (src.stem + ext)
        af = "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5:LRA=11"
        if fmt == "opus":
            cmd = [
                "ffmpeg", "-y", "-i", str(src), "-af", af,
                "-ac", "1", "-ar", "24000",
                "-c:a", "libopus", "-b:a", bitrate, "-vbr", "on", "-application", "voip",
                str(dst),
            ]
        else:
            cmd = [
                "ffmpeg", "-y", "-i", str(src), "-af", af,
                "-ac", "1", "-ar", "24000",
                "-c:a", "aac", "-b:a", bitrate, "-movflags", "+faststart",
                str(dst),
            ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"  {src.name} -> {dst.name} ({dst.stat().st_size / 1024:.1f} KB)")
        count += 1
    print(f"Transcoded {count} voice clips to {bitrate} {fmt.upper()}.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="DramaRead asset compression & budget auditor")
    parser.add_argument("--check", action="store_true", help="Verify all assets respect size budgets")
    parser.add_argument("--compress-audio", nargs=2, metavar=("IN_DIR", "OUT_DIR"), help="Batch transcode TTS clips to 24kbps AAC (.m4a) or Opus")
    parser.add_argument("--bitrate", default="24k", help="Target audio bitrate (default: 24k)")
    parser.add_argument("--format", choices=["m4a", "opus"], default="m4a", help="Output audio format (default: m4a for 100%% iOS/WeChat/Desktop compatibility)")
    args = parser.parse_args()

    if args.compress_audio:
        return compress_audio_dir(Path(args.compress_audio[0]), Path(args.compress_audio[1]), args.bitrate, args.format)
    return check_budgets()


if __name__ == "__main__":
    sys.exit(main())
