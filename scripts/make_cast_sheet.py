#!/usr/bin/env python3
"""
DramaRead Multi-Character Cast Reference Sheet Generator (v2.4)

Solves the 3-image `ImagePaths` limit for large ensemble scenes (4–6+ characters
in one frame, e.g. Chapter 5's Betrothal Feast) by stitching selected character
portraits from `docs/STORY_BIBLE.json` into a single crisp reference sheet PNG
with numbered, color-coded frames AND printing a ready-to-paste face-lock prompt
block mapping each slot to its canonical 5-dimension visual anchor.

Always output generated reference sheets to a scratch/temp folder (never commit).

Usage:
  python3 scripts/make_cast_sheet.py \\
    --chars edmond mercedes father morrel danglars caderousse \\
    --out /tmp/ch05_feast_cast_sheet.png

  # Override specific emotions or prefer high-res raw source portraits:
  python3 scripts/make_cast_sheet.py \\
    --chars edmond:neutral mercedes:joy fernand:jealous danglars:venom \\
    --raw-dir /path/to/artifacts \\
    --out /tmp/cast_sheet.png \\
    --prompt-out /tmp/cast_sheet_prompt.txt
"""

from __future__ import annotations

import argparse
import glob
import json
import math
import os
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
BIBLE_PATH = ROOT / "docs" / "STORY_BIBLE.json"

FONT_CANDIDATES = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for p in FONT_CANDIDATES:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def hex_to_rgb(hex_color: str, fallback=(200, 162, 86)) -> tuple[int, int, int]:
    h = str(hex_color or "").strip().lstrip("#")
    if len(h) == 6:
        try:
            return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))
        except ValueError:
            pass
    return fallback


def resolve_portrait(char_key: str, emotion: str, char_def: dict, raw_dir: Path | None) -> Path:
    # 1. Prefer high-res raw/artifact image when --raw-dir is provided
    if raw_dir and raw_dir.exists():
        patterns = [
            f"*_{char_key}_{emotion}_*.jpg",
            f"*_{char_key}_{emotion}_*.png",
            f"*{char_key}_{emotion}*.jpg",
            f"*{char_key}_{emotion}*.png",
        ]
        for pat in patterns:
            matches = sorted(raw_dir.glob(pat))
            if matches:
                return matches[-1]

    # 2. Fall back to canonical WebP portrait from STORY_BIBLE.json
    emotions = char_def.get("emotions") or {}
    rel = emotions.get(emotion) or char_def.get("basePortrait")
    if not rel:
        raise FileNotFoundError(f"No portrait registered for {char_key}:{emotion} in STORY_BIBLE.json")
    path = ROOT / rel.lstrip("./")
    if not path.exists():
        raise FileNotFoundError(f"Portrait file missing on disk: {path}")
    return path


def build_cast_sheet(entries: list[dict], title: str) -> Image.Image:
    n = len(entries)
    cols = 2 if n <= 4 else 3
    rows = math.ceil(n / cols)
    tile_size = 440
    label_h = 54
    pad = 24
    header_h = 62

    sheet_w = cols * tile_size + (cols + 1) * pad
    sheet_h = header_h + rows * (tile_size + label_h) + (rows + 1) * pad

    sheet = Image.new("RGB", (sheet_w, sheet_h), (242, 236, 224))
    draw = ImageDraw.Draw(sheet)

    title_font = load_font(26)
    badge_font = load_font(20)
    sub_font = load_font(15)

    # Top archival parchment header
    draw.rectangle([0, 0, sheet_w, header_h], fill=(22, 28, 38))
    draw.line([(0, header_h - 1), (sheet_w, header_h - 1)], fill=(200, 162, 86), width=3)
    draw.text((pad, 16), title, font=title_font, fill=(242, 220, 168))

    for idx, item in enumerate(entries):
        r, c = divmod(idx, cols)
        x0 = pad + c * (tile_size + pad)
        y0 = header_h + pad + r * (tile_size + label_h + pad)
        rgb = hex_to_rgb(item["ringColor"])

        with Image.open(item["portraitPath"]) as im:
            im_rgb = ImageOps.fit(im.convert("RGB"), (tile_size, tile_size), method=Image.Resampling.LANCZOS)
            sheet.paste(im_rgb, (x0, y0))

        # Thick color-coded reference border
        draw.rectangle([x0 - 3, y0 - 3, x0 + tile_size + 3, y0 + tile_size + 3], outline=rgb, width=6)

        # Clean high-contrast plate footer
        fy0 = y0 + tile_size + 4
        draw.rectangle([x0 - 3, fy0, x0 + tile_size + 3, fy0 + label_h - 4], fill=(20, 26, 35), outline=rgb, width=2)
        slot_code = f"#{idx + 1}  {item['key'].upper()} · {item['name']}"
        sub_text = f"emotion: {item['emotion']} | age {item.get('age', '?')}"
        draw.text((x0 + 10, fy0 + 5), slot_code, font=badge_font, fill=(247, 236, 208))
        draw.text((x0 + 10, fy0 + 30), sub_text, font=sub_font, fill=(182, 174, 158))

    return sheet


def build_prompt_block(entries: list[dict]) -> str:
    lines = [
        "=== Multi-Cast Face-Lock Reference Prompt Block ===",
        "Reference the attached Cast Reference Sheet (strictly preserve each character's exact face, age, hair, and costume silhouette — DO NOT draw any text, numbers, labels, or frames from the reference sheet into the final illustration):",
    ]
    for idx, item in enumerate(entries, start=1):
        lines.append(
            f"- Slot #{idx} ({item['key'].upper()} / {item['name']}, emotion={item['emotion']}): {item['visualAnchor']}"
        )
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="DramaRead Multi-Character Cast Reference Sheet Generator")
    parser.add_argument(
        "--chars",
        nargs="+",
        required=True,
        help="Character keys from STORY_BIBLE.json, optionally with :emotion (e.g. edmond mercedes:joy fernand:jealous)",
    )
    parser.add_argument("--raw-dir", help="Optional directory containing high-res source portrait JPG/PNG files")
    parser.add_argument("--title", default="DramaRead Cast Reference Sheet — Face & Costume Lock", help="Header title")
    parser.add_argument("--out", required=True, help="Output PNG path (use scratch/temp folder, never git)")
    parser.add_argument("--prompt-out", help="Optional path to save the generated multi-cast lock prompt text")
    args = parser.parse_args()

    if not BIBLE_PATH.exists():
        print(f"[ERROR] Missing {BIBLE_PATH}", file=sys.stderr)
        return 1

    bible = json.loads(BIBLE_PATH.read_text(encoding="utf-8"))
    chars_db = bible.get("characters") or {}
    raw_dir = Path(args.raw_dir) if args.raw_dir else None

    entries = []
    for spec in args.chars:
        if ":" in spec:
            key, emo = spec.split(":", 1)
        else:
            key, emo = spec, "neutral"
        cdef = chars_db.get(key)
        if not cdef:
            print(f"[ERROR] Unknown character '{key}' in {BIBLE_PATH}. Available: {', '.join(chars_db.keys())}", file=sys.stderr)
            return 1
        portrait_path = resolve_portrait(key, emo, cdef, raw_dir)
        entries.append({
            "key": key,
            "emotion": emo,
            "name": cdef.get("name", key),
            "age": cdef.get("ageAtFrontier", "?"),
            "ringColor": (cdef.get("voice") or {}).get("ringColor", "#c8a256"),
            "visualAnchor": cdef.get("visualAnchor", ""),
            "portraitPath": portrait_path,
        })

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet = build_cast_sheet(entries, args.title)
    sheet.save(out_path, format="PNG")
    prompt_block = build_prompt_block(entries)
    if args.prompt_out:
        p_out = Path(args.prompt_out)
        p_out.parent.mkdir(parents=True, exist_ok=True)
        p_out.write_text(prompt_block + "\n", encoding="utf-8")

    print(f"[OK] Generated {len(entries)}-character Cast Reference Sheet ({sheet.width}x{sheet.height}) -> {out_path}")
    for e in entries:
        src_kind = "RAW" if (raw_dir and raw_dir in e["portraitPath"].parents) else "WebP"
        print(f"  - {e['key']}:{e['emotion']} [{src_kind}] <- {e['portraitPath']}")
    print("")
    print(prompt_block)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
