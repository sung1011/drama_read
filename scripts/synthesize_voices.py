#!/usr/bin/env python3
"""
DramaRead Offline Multi-Voice Neural Audio Synthesizer & Syncer (v2.4)

Synthesizes expressive, character-locked Chinese neural voice tracks for every
main beat and ECHO_CHOICE branch using `edge-tts` + `ffmpeg` loudness normalization,
transcodes to universal 24kbps mono 24kHz AAC (.m4a +faststart, 100% compatible
with iOS Safari / WeChat / Android / Desktop) or 24kbps Opus, and cleanly syncs:
  - `AUDIO_CLIPS` map inside `js/data-chXX.js`
  - `audioAssets` list inside `js/catalog.js`

Uses an incremental SHA-1 text+voice cache in the system temp dir so re-running
only re-synthesizes edited lines (0 redundant network calls).

Usage:
  python3 scripts/synthesize_voices.py --chapter ch01 --sync
  python3 scripts/synthesize_voices.py --all --sync
  python3 scripts/synthesize_voices.py --chapter ch04 --dry-run
  python3 scripts/synthesize_voices.py --chapter ch04 --import-dir /path/to/wavs --sync
"""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BIBLE_PATH = ROOT / "docs" / "STORY_BIBLE.json"
CACHE_PATH = Path(tempfile.gettempdir()) / "dramaread_neural_voice_cache_v1.json"

EMOTION_DELTAS: dict[str, tuple[int, int]] = {
    # emotion: (rate_delta_pct, pitch_delta_hz)
    "neutral": (0, 0),
    "joy": (5, 3),
    "tender": (-5, 1),
    "firm": (-4, -2),
    "serious": (-4, -2),
    "grief": (-7, -3),
    "weak": (-9, -4),
    "tears": (-6, -2),
    "dark": (-6, -4),
    "anxious": (5, 3),
    "suspicious": (-4, -2),
    "fawn": (3, 2),
    "venom": (-3, -3),
    "blush": (6, 4),
    "greedy": (4, 2),
    "sneer": (2, 1),
    "smirk": (2, 1),
    "angry": (6, 3),
    "jealous": (5, 3),
    "pleading": (3, 3),
    "stern": (-4, -3),
    "gentle": (-5, 0),
    "charm": (2, 2),
    "panic": (6, 4),
    "alarmed": (5, 3),
    "wry": (1, -1),
    "sullen": (-6, -4),
    "amused": (3, 2),
    "shrewd": (-3, -1),
    "shocked": (7, 5),
    "disguised": (2, 1),
    "intense": (4, 3),
    "contempt": (-6, -4),
    "astonished": (5, 4),
}


def parse_delta(val: str, suffix: str) -> int:
    m = re.match(r"^([+-]?\d+)", str(val or "0").strip())
    return int(m.group(1)) if m else 0


def fmt_delta(num: int, suffix: str) -> str:
    sign = "+" if num >= 0 else ""
    return f"{sign}{num}{suffix}"


def clamp(v: int, lo: int, hi: int) -> int:
    return max(lo, min(hi, v))


def load_chapter_lines(chapter_ids: list[str] | None) -> list[dict]:
    loader = r"""
      const fs = require("fs");
      const path = require("path");
      const vm = require("vm");
      const root = process.argv[1];
      const filter = process.argv[2] ? process.argv[2].split(",") : null;
      const sandbox = vm.createContext({ window: { DRAMA_CHAPTERS: [] } });
      const jsDir = path.join(root, "js");
      for (const f of fs.readdirSync(jsDir).filter(x => /^data-ch\d+\.js$/.test(x)).sort()) {
        vm.runInContext(fs.readFileSync(path.join(jsDir, f), "utf8"), sandbox, { filename: f });
      }
      const out = sandbox.window.DRAMA_CHAPTERS
        .filter(c => !filter || filter.includes(c.id))
        .map(c => {
          const lines = [];
          for (const [idx, n] of (c.SCRIPT || []).entries()) {
            const bid = n.id || `${c.id}_b${String(idx + 1).padStart(2, "0")}`;
            if (n.text && n.type !== "INSPECT") {
              lines.push({
                key: bid,
                speaker: n.speaker || "narrator",
                emotion: n.emotion || "neutral",
                text: n.text
              });
            }
            for (const [oi, opt] of (n.choice?.options || []).entries()) {
              for (const [ei, eb] of (opt.echoBeats || []).entries()) {
                if (eb.text) {
                  lines.push({
                    key: `${bid}__e${oi}_${ei}`,
                    speaker: eb.speaker || "narrator",
                    emotion: eb.emotion || "neutral",
                    text: eb.text
                  });
                }
              }
            }
          }
          return { id: c.id, title: c.title, SPEAKERS: c.SPEAKERS || {}, lines };
        });
      process.stdout.write(JSON.stringify(out));
    """
    arg_filter = ",".join(chapter_ids) if chapter_ids else ""
    res = subprocess.run(["node", "-e", loader, str(ROOT), arg_filter], check=True, capture_output=True, text=True)
    return json.loads(res.stdout)


def resolve_voice_params(speaker_key: str, emotion: str, bible_chars: dict, ch_speakers: dict) -> tuple[str, str, str]:
    sp = ch_speakers.get(speaker_key) or {}
    cdef = bible_chars.get(sp.get("voiceFrom") or speaker_key) or {}
    v = cdef.get("voice") or {}
    gender = v.get("gender") or sp.get("gender") or "male"

    neural_voice = v.get("neuralVoice")
    if not neural_voice:
        neural_voice = "zh-CN-XiaoyiNeural" if gender == "female" else "zh-CN-YunyangNeural"

    base_rate = parse_delta(v.get("neuralRate", "+0%"), "%")
    base_pitch = parse_delta(v.get("neuralPitch", "+0Hz"), "Hz")

    if speaker_key == "narrator":
        d_rate, d_pitch = (0, 0)
    else:
        d_rate, d_pitch = EMOTION_DELTAS.get(emotion, (0, 0))

    rate = fmt_delta(clamp(base_rate + d_rate, -25, 25), "%")
    pitch = fmt_delta(clamp(base_pitch + d_pitch, -20, 15), "Hz")
    return neural_voice, rate, pitch


def transcode_audio(src: Path, dst: Path, bitrate: str, fmt: str) -> None:
    af = "silenceremove=start_periods=1:start_silence=0.04:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5:LRA=11"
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


async def synthesize_one_edge(text: str, voice: str, rate: str, pitch: str, tmp_mp3: Path, retries: int = 3) -> None:
    import edge_tts

    last_err: Exception | None = None
    for attempt in range(1, retries + 1):
        try:
            comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
            await comm.save(str(tmp_mp3))
            if tmp_mp3.exists() and tmp_mp3.stat().st_size > 200:
                return
            raise RuntimeError("Empty audio received from edge-tts")
        except Exception as err:
            last_err = err
            if attempt < retries:
                await asyncio.sleep(1.0 * attempt)
    raise RuntimeError(f"edge-tts failed after {retries} tries: {last_err}")


def load_cache() -> dict:
    if CACHE_PATH.exists():
        try:
            return json.loads(CACHE_PATH.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}


def save_cache(data: dict) -> None:
    try:
        CACHE_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception:
        pass


def sync_audio_clips_into_chapter_js(chapter_id: str, clip_map: dict[str, str]) -> None:
    js_path = ROOT / "js" / f"data-{chapter_id}.js"
    src = js_path.read_text(encoding="utf-8")

    entries = ",\n".join(f'    "{k}": "{v}"' for k, v in clip_map.items())
    block = f"  // AUTO-GENERATED AUDIO_CLIPS START\n  AUDIO_CLIPS: {{\n{entries}\n  }},\n  // AUTO-GENERATED AUDIO_CLIPS END"

    marker_re = re.compile(
        r"  // AUTO-GENERATED AUDIO_CLIPS START.*?// AUTO-GENERATED AUDIO_CLIPS END",
        re.DOTALL,
    )
    if marker_re.search(src):
        updated = marker_re.sub(block, src, count=1)
    else:
        # Insert right before `deduceUnlockRel:` or before closing `});`
        anchor = "  deduceUnlockRel:"
        if anchor in src:
            updated = src.replace(anchor, block + "\n\n" + anchor, 1)
        else:
            idx = src.rfind("});")
            if idx == -1:
                raise RuntimeError(f"Could not find closing '}});' in {js_path}")
            updated = src[:idx].rstrip() + ",\n\n" + block.rstrip(",") + "\n});\n"

    js_path.write_text(updated, encoding="utf-8")


def sync_audio_assets_into_catalog(chapter_id: str, audio_urls: list[str]) -> None:
    cat_path = ROOT / "js" / "catalog.js"
    src = cat_path.read_text(encoding="utf-8")

    # Find chapter block by `id: "chXX",`
    id_marker = f'id: "{chapter_id}",'
    start = src.find(id_marker)
    if start == -1:
        raise RuntimeError(f"Could not find {id_marker} in {cat_path}")

    # Find chapterAssets closing `]` inside this chapter entry
    ca_start = src.find("chapterAssets:", start)
    ca_end = src.find("]", ca_start)
    if ca_start == -1 or ca_end == -1:
        raise RuntimeError(f"Could not find chapterAssets array for {chapter_id} in {cat_path}")

    # Find end of this chapter object (`  }` at indent 2)
    next_obj = src.find("\n  },", ca_end)
    if next_obj == -1:
        next_obj = src.find("\n  }\n];", ca_end)
    if next_obj == -1:
        raise RuntimeError(f"Could not locate end of chapter object for {chapter_id} in {cat_path}")

    arr_lines = ",\n".join(f'      "{u}"' for u in audio_urls)
    audio_block = f",\n    audioAssets: [\n{arr_lines}\n    ]"

    existing_re = re.compile(r",\s*audioAssets:\s*\[.*?\]", re.DOTALL)
    segment = src[ca_end + 1 : next_obj]
    if existing_re.search(segment):
        new_segment = existing_re.sub(audio_block, segment, count=1)
    else:
        new_segment = audio_block + segment

    updated = src[: ca_end + 1] + new_segment + src[next_obj:]
    cat_path.write_text(updated, encoding="utf-8")


async def process_chapter(
    ch: dict,
    bible_chars: dict,
    fmt: str,
    bitrate: str,
    concurrency: int,
    force: bool,
    dry_run: bool,
    import_dir: Path | None,
    sync_files: bool,
    cache: dict,
) -> tuple[int, float]:
    cid = ch["id"]
    ext = ".opus" if fmt == "opus" else ".m4a"
    out_dir = ROOT / "assets" / cid / "audio"
    lines = ch["lines"]
    print(f"\n=== [{cid}] {ch['title']} — {len(lines)} spoken clips ({fmt.upper()} @ {bitrate}) ===")

    if dry_run:
        for item in lines[:8]:
            v, r, p = resolve_voice_params(item["speaker"], item["emotion"], bible_chars, ch["SPEAKERS"])
            print(f"  [DRY] {item['key']:16s} {item['speaker']:10s} ({item['emotion']:10s}) -> {v} rate={r} pitch={p}")
        if len(lines) > 8:
            print(f"  ... ({len(lines) - 8} more lines)")
        return len(lines), 0.0

    if not shutil.which("ffmpeg"):
        raise RuntimeError("ffmpeg is required on PATH")

    out_dir.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(concurrency)
    clip_map: dict[str, str] = {}
    synthesized = 0
    reused = 0

    with tempfile.TemporaryDirectory(prefix=f"dramaread_tts_{cid}_") as tmp_dir_str:
        tmp_dir = Path(tmp_dir_str)

        async def handle_line(item: dict) -> None:
            nonlocal synthesized, reused
            key = item["key"]
            rel_url = f"./assets/{cid}/audio/{key}{ext}"
            dst_path = out_dir / f"{key}{ext}"
            voice, rate, pitch = resolve_voice_params(item["speaker"], item["emotion"], bible_chars, ch["SPEAKERS"])
            sig = hashlib.sha1(f"{voice}|{rate}|{pitch}|{fmt}|{bitrate}|{item['text']}".encode("utf-8")).hexdigest()[:16]
            cache_key = f"{cid}:{key}"

            if not force and dst_path.exists() and dst_path.stat().st_size > 200 and cache.get(cache_key) == sig:
                reused += 1
                return

            async with sem:
                if import_dir:
                    matched = None
                    for cand_ext in (".wav", ".mp3", ".flac", ".m4a", ".ogg"):
                        p = import_dir / f"{key}{cand_ext}"
                        if p.exists():
                            matched = p
                            break
                    if not matched:
                        raise FileNotFoundError(f"Missing imported audio file for {key} in {import_dir}")
                    await asyncio.to_thread(transcode_audio, matched, dst_path, bitrate, fmt)
                else:
                    tmp_mp3 = tmp_dir / f"{key}.mp3"
                    await synthesize_one_edge(item["text"], voice, rate, pitch, tmp_mp3)
                    await asyncio.to_thread(transcode_audio, tmp_mp3, dst_path, bitrate, fmt)

                cache[cache_key] = sig
                synthesized += 1

        await asyncio.gather(*(handle_line(item) for item in lines))

    # Maintain deterministic order matching script order
    for item in lines:
        key = item["key"]
        clip_map[key] = f"./assets/{cid}/audio/{key}{ext}"

    # Remove stale clip files not in current script
    valid_names = {f"{item['key']}{ext}" for item in lines}
    for f in out_dir.iterdir():
        if f.is_file() and f.name not in valid_names:
            f.unlink()

    total_kb = sum((out_dir / f"{item['key']}{ext}").stat().st_size for item in lines) / 1024.0
    print(f"  [OK] {cid}: {synthesized} synthesized, {reused} cached, total = {total_kb:.1f} KB")

    if sync_files:
        sync_audio_clips_into_chapter_js(cid, clip_map)
        sync_audio_assets_into_catalog(cid, list(clip_map.values()))
        print(f"  [SYNC] Updated js/data-{cid}.js (AUDIO_CLIPS) & js/catalog.js (audioAssets)")

    return len(lines), total_kb


async def async_main() -> int:
    parser = argparse.ArgumentParser(description="DramaRead Offline Multi-Voice Neural Audio Synthesizer")
    parser.add_argument("--chapter", action="append", help="Chapter ID(s), e.g. --chapter ch01")
    parser.add_argument("--all", action="store_true", help="Synthesize all chapters")
    parser.add_argument("--format", choices=["m4a", "opus"], default="m4a", help="Audio container/codec (default: m4a AAC for 100%% iOS/WeChat compatibility)")
    parser.add_argument("--bitrate", default="24k", help="Target bitrate (default: 24k)")
    parser.add_argument("--concurrency", type=int, default=4, help="Parallel synthesis workers (default: 4)")
    parser.add_argument("--force", action="store_true", help="Ignore cache and regenerate all clips")
    parser.add_argument("--dry-run", action="store_true", help="Preview speaker voice & prosody assignments only")
    parser.add_argument("--import-dir", help="Import pre-recorded wav/mp3 files named <beatKey>.<ext> instead of calling edge-tts")
    parser.add_argument("--sync", action="store_true", help="Write AUDIO_CLIPS to js/data-chXX.js and audioAssets to js/catalog.js")
    args = parser.parse_args()

    ch_filter = None if args.all else (args.chapter or None)
    if not ch_filter and not args.all:
        parser.error("Specify --chapter chXX or --all")

    bible = json.loads(BIBLE_PATH.read_text(encoding="utf-8"))
    bible_chars = bible.get("characters") or {}
    chapters = load_chapter_lines(ch_filter)
    cache = load_cache()
    import_dir = Path(args.import_dir) if args.import_dir else None

    grand_clips = 0
    grand_kb = 0.0
    for ch in chapters:
        cnt, kb = await process_chapter(
            ch, bible_chars, args.format, args.bitrate, args.concurrency,
            args.force, args.dry_run, import_dir, args.sync, cache
        )
        grand_clips += cnt
        grand_kb += kb

    if not args.dry_run:
        save_cache(cache)
        print(f"\n[DONE] Total: {grand_clips} clips, {grand_kb:.1f} KB across {len(chapters)} chapter(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(async_main()))
