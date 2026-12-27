#!/usr/bin/env python3
"""
DramaRead Stage Coordinate Grid & Anchor Proof Tool (v2.3)

Two modes for Stage 3 visual precision:
  1) --grid    : Overlay a 10% / 5% coordinate ruler onto raw or WebP stage plates so VLM
                 can read exact percentage coordinates (x, y, w, h) instead of estimating.
  2) --anchors : Load STAGE_ANCHORS & INSPECT hotspots directly from js/data-chXX.js,
                 draw golden character ellipses, cyan scenery ellipses, and crimson-gold
                 INSPECT pins onto each 3:4 plate, and stitch a per-chapter proof sheet.

Always write outputs to a temporary/scratch folder (never commit preview sheets to git).

Examples:
  python3 scripts/grid_preview.py --grid assets/ch03/bg_catalan_cottage.webp --out /tmp/grid.png
  python3 scripts/grid_preview.py --anchors --chapter ch03 --out /tmp/anchor_proofs
  python3 scripts/grid_preview.py --anchors --all --out /tmp/anchor_proofs
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent

FONT_CANDIDATES = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def load_chapters_via_node(chapter_ids: list[str] | None = None) -> list[dict]:
    loader = r"""
      const fs = require("fs");
      const path = require("path");
      const vm = require("vm");
      const root = process.argv[1];
      const filter = process.argv[2] ? process.argv[2].split(",") : null;
      const sandbox = vm.createContext({ window: { DRAMA_CHAPTERS: [] } });
      const jsDir = path.join(root, "js");
      for (const f of fs.readdirSync(jsDir).filter(x => /^data-ch\d+\.js$/.test(x)).sort()) {
        const code = fs.readFileSync(path.join(jsDir, f), "utf8");
        vm.runInContext(code, sandbox, { filename: f });
      }
      const out = sandbox.window.DRAMA_CHAPTERS
        .filter(c => !filter || filter.includes(c.id))
        .map(c => ({
          id: c.id,
          shortLabel: c.shortLabel,
          title: c.title,
          ASSETS: c.ASSETS || {},
          STAGE_ANCHORS: c.STAGE_ANCHORS || {},
          INSPECTS: (c.SCRIPT || [])
            .filter(n => n.type === "INSPECT")
            .map(n => ({ id: n.id, stage: n.stage, hotspots: n.hotspots || [] }))
        }));
      process.stdout.write(JSON.stringify(out));
    """
    arg_filter = ",".join(chapter_ids) if chapter_ids else ""
    res = subprocess.run(
        ["node", "-e", loader, str(ROOT), arg_filter],
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(res.stdout)


def draw_label_pill(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    text: str,
    font: ImageFont.ImageFont,
    bg_rgba: tuple[int, int, int, int],
    border_rgba: tuple[int, int, int, int],
    text_rgba: tuple[int, int, int, int],
    img_w: int,
    img_h: int,
) -> None:
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad_x, pad_y = 7, 4
    w, h = tw + pad_x * 2, th + pad_y * 2
    x0 = max(4, min(img_w - w - 4, int(round(cx - w / 2))))
    y0 = max(4, min(img_h - h - 4, int(round(cy - h / 2))))
    draw.rounded_rectangle(
        [x0, y0, x0 + w, y0 + h],
        radius=max(6, h // 3),
        fill=bg_rgba,
        outline=border_rgba,
        width=2,
    )
    draw.text((x0 + pad_x, y0 + pad_y - bbox[1]), text, font=font, fill=text_rgba)


def draw_coordinate_grid(base: Image.Image, strong: bool = True) -> Image.Image:
    img = base.convert("RGBA")
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    w, h = img.size
    font = load_font(max(13, int(w * 0.019)))

    minor_alpha = 55 if strong else 26
    major_alpha = 155 if strong else 70
    shadow_alpha = 110 if strong else 45

    # Minor 5% grid lines
    for pct in range(5, 100, 10):
        x = int(round(w * pct / 100))
        y = int(round(h * pct / 100))
        draw.line([(x, 0), (x, h)], fill=(255, 240, 200, minor_alpha), width=1)
        draw.line([(0, y), (w, y)], fill=(255, 240, 200, minor_alpha), width=1)

    # Major 10% grid lines + labels
    for pct in range(10, 100, 10):
        x = int(round(w * pct / 100))
        y = int(round(h * pct / 100))
        # Dark backing line for contrast on bright skies
        draw.line([(x + 1, 0), (x + 1, h)], fill=(10, 14, 20, shadow_alpha), width=2)
        draw.line([(0, y + 1), (w, y + 1)], fill=(10, 14, 20, shadow_alpha), width=2)
        # Warm brass/white line
        color = (245, 212, 130, major_alpha) if pct != 50 else (110, 235, 255, min(220, major_alpha + 40))
        draw.line([(x, 0), (x, h)], fill=color, width=2 if pct == 50 else 1)
        draw.line([(0, y), (w, y)], fill=color, width=2 if pct == 50 else 1)

        if strong:
            lbl = str(pct)
            # Top & bottom X ticks
            draw_label_pill(draw, x, 16, lbl, font, (12, 16, 22, 195), (214, 178, 98, 200), (247, 236, 205, 255), w, h)
            draw_label_pill(draw, x, h - 16, lbl, font, (12, 16, 22, 195), (214, 178, 98, 200), (247, 236, 205, 255), w, h)
            # Left & right Y ticks
            draw_label_pill(draw, 18, y, lbl, font, (12, 16, 22, 195), (214, 178, 98, 200), (247, 236, 205, 255), w, h)
            draw_label_pill(draw, w - 18, y, lbl, font, (12, 16, 22, 195), (214, 178, 98, 200), (247, 236, 205, 255), w, h)

    if strong:
        # Subtle intersection markers every 20%
        for gx in range(20, 100, 20):
            for gy in range(20, 100, 20):
                px, py = int(round(w * gx / 100)), int(round(h * gy / 100))
                draw.ellipse([px - 3, py - 3, px + 3, py + 3], fill=(255, 230, 150, 210), outline=(10, 14, 20, 220))

    return Image.alpha_composite(img, overlay).convert("RGB")


def draw_anchor_overlay(
    base: Image.Image,
    stage_key: str,
    anchor_cfg: dict,
    hotspots: list[dict],
    show_grid: bool = True,
) -> Image.Image:
    img = draw_coordinate_grid(base, strong=False) if show_grid else base.convert("RGB")
    img_rgba = img.convert("RGBA")
    overlay = Image.new("RGBA", img_rgba.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    w, h = img_rgba.size
    font = load_font(max(14, int(w * 0.020)))
    title_font = load_font(max(16, int(w * 0.024)))

    # 1. Props (scenery / landmarks) in vivid cyan/teal
    for prop in anchor_cfg.get("props", []):
        cx = w * prop["x"] / 100.0
        cy = h * prop["y"] / 100.0
        rx = w * prop["w"] / 200.0
        ry = h * prop["h"] / 200.0
        draw.ellipse(
            [cx - rx, cy - ry, cx + rx, cy + ry],
            fill=(70, 205, 225, 36),
            outline=(92, 228, 245, 235),
            width=3,
        )
        draw.line([(cx - 8, cy), (cx + 8, cy)], fill=(92, 228, 245, 235), width=2)
        draw.line([(cx, cy - 8), (cx, cy + 8)], fill=(92, 228, 245, 235), width=2)
        lbl = f"[景] {prop.get('label', prop.get('id'))} ({prop['x']},{prop['y']})"
        draw_label_pill(
            draw, cx, max(24, cy - ry - 14), lbl, font,
            (10, 24, 34, 220), (92, 228, 245, 240), (195, 248, 255, 255), w, h
        )

    # 2. Characters in warm brass gold
    for ckey, cobj in anchor_cfg.get("chars", {}).items():
        cx = w * cobj["x"] / 100.0
        cy = h * cobj["y"] / 100.0
        rx = w * cobj["w"] / 200.0
        ry = h * cobj["h"] / 200.0
        draw.ellipse(
            [cx - rx, cy - ry, cx + rx, cy + ry],
            fill=(235, 190, 95, 42),
            outline=(245, 204, 112, 245),
            width=4,
        )
        draw.line([(cx - 9, cy), (cx + 9, cy)], fill=(255, 228, 150, 245), width=2)
        draw.line([(cx, cy - 9), (cx, cy + 9)], fill=(255, 228, 150, 245), width=2)
        lbl = f"[角] {cobj.get('label', ckey)} ({cobj['x']},{cobj['y']})"
        draw_label_pill(
            draw, cx, max(24, cy - ry - 14), lbl, font,
            (26, 20, 12, 225), (245, 204, 112, 245), (255, 241, 202, 255), w, h
        )

    # 3. INSPECT hotspots in crimson-gold pins
    for idx, hs in enumerate(hotspots, start=1):
        px = w * hs["x"] / 100.0
        py = h * hs["y"] / 100.0
        r = max(14, int(w * 0.022))
        draw.ellipse(
            [px - r, py - r, px + r, py + r],
            fill=(220, 62, 74, 195),
            outline=(255, 224, 140, 255),
            width=3,
        )
        draw.text((px - 5, py - 9), str(idx), font=font, fill=(255, 250, 235, 255))
        lbl = f"[勘#{idx}] {hs.get('title') or hs.get('label') or hs.get('id')} ({hs['x']},{hs['y']})"
        draw_label_pill(
            draw, px, min(h - 24, py + r + 16), lbl, font,
            (46, 14, 18, 230), (245, 110, 118, 245), (255, 222, 224, 255), w, h
        )

    # Top header banner
    char_cnt = len(anchor_cfg.get("chars", {}))
    prop_cnt = len(anchor_cfg.get("props", {}))
    banner = f"{stage_key}  |  角色:{char_cnt}  景物:{prop_cnt}  勘查:{len(hotspots)}"
    draw_label_pill(
        draw, w / 2, 20, banner, title_font,
        (10, 14, 22, 225), (200, 162, 86, 230), (247, 236, 210, 255), w, h
    )

    return Image.alpha_composite(img_rgba, overlay).convert("RGB")


def stitch_contact_sheet(images: list[Image.Image], title: str) -> Image.Image:
    if not images:
        raise ValueError("No images to stitch")
    target_w, target_h = 540, 720
    pad = 16
    header_h = 48
    cols = len(images) if len(images) <= 4 else 3
    rows = (len(images) + cols - 1) // cols
    sheet_w = cols * target_w + (cols + 1) * pad
    sheet_h = header_h + rows * target_h + (rows + 1) * pad
    sheet = Image.new("RGB", (sheet_w, sheet_h), (13, 18, 26))
    draw = ImageDraw.Draw(sheet)
    title_font = load_font(22)
    draw.text((pad, 12), title, font=title_font, fill=(235, 208, 140))

    for i, im in enumerate(images):
        r, c = divmod(i, cols)
        resized = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
        x = pad + c * (target_w + pad)
        y = header_h + pad + r * (target_h + pad)
        sheet.paste(resized, (x, y))
        draw.rectangle([x - 1, y - 1, x + target_w, y + target_h], outline=(200, 162, 86), width=2)
    return sheet


def main() -> int:
    parser = argparse.ArgumentParser(description="DramaRead 3:4 Coordinate Grid & Anchor Proof Tool")
    parser.add_argument("--grid", metavar="IMAGE", help="Overlay 10%%/5%% coordinate grid onto a single image")
    parser.add_argument("--anchors", action="store_true", help="Render STAGE_ANCHORS & INSPECT overlays from chapter data")
    parser.add_argument("--chapter", action="append", help="Chapter ID(s), e.g. --chapter ch03")
    parser.add_argument("--all", action="store_true", help="Process all chapters in js/data-ch*.js")
    parser.add_argument("--no-grid", action="store_true", help="Hide subtle background grid in --anchors mode")
    parser.add_argument("--out", required=True, help="Output image path (for --grid) or output directory (for --anchors)")
    args = parser.parse_args()

    if args.grid:
        src = Path(args.grid)
        if not src.is_absolute():
            src = ROOT / src
        if not src.exists():
            print(f"[ERROR] File not found: {src}", file=sys.stderr)
            return 1
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(src) as im:
            gridded = draw_coordinate_grid(im, strong=True)
            gridded.save(out_path, format="PNG")
        print(f"[OK] Saved coordinate calibration grid -> {out_path}")
        return 0

    if args.anchors:
        ch_filter = None if args.all else (args.chapter or None)
        if not ch_filter and not args.all:
            print("[ERROR] Specify --chapter chXX or --all with --anchors", file=sys.stderr)
            return 1
        chapters = load_chapters_via_node(ch_filter)
        if not chapters:
            print("[ERROR] No matching chapters found", file=sys.stderr)
            return 1
        out_dir = Path(args.out)
        out_dir.mkdir(parents=True, exist_ok=True)

        for ch in chapters:
            cid = ch["id"]
            hotspot_by_stage: dict[str, list[dict]] = {}
            for insp in ch["INSPECTS"]:
                hotspot_by_stage.setdefault(insp["stage"], []).extend(insp["hotspots"])

            rendered_plates: list[Image.Image] = []
            for stage_key, anchor_cfg in ch["STAGE_ANCHORS"].items():
                rel_asset = ch["ASSETS"].get(stage_key)
                if not rel_asset:
                    continue
                img_path = ROOT / rel_asset.lstrip("./")
                if not img_path.exists():
                    print(f"[WARN] Missing stage image {img_path}", file=sys.stderr)
                    continue
                with Image.open(img_path) as im:
                    annotated = draw_anchor_overlay(
                        im,
                        stage_key,
                        anchor_cfg,
                        hotspot_by_stage.get(stage_key, []),
                        show_grid=not args.no_grid,
                    )
                    indiv_path = out_dir / f"{cid}_{stage_key}_anchors.png"
                    annotated.save(indiv_path, format="PNG")
                    rendered_plates.append(annotated)

            if rendered_plates:
                sheet = stitch_contact_sheet(
                    rendered_plates,
                    f"DramaRead Anchor Proof · {ch['shortLabel']}：{ch['title']} ({cid})   [金=角色  青=景物  红=勘查热点]",
                )
                sheet_path = out_dir / f"{cid}_anchors_sheet.png"
                sheet.save(sheet_path, format="PNG")
                print(f"[OK] {cid}: {len(rendered_plates)} plates + contact sheet -> {sheet_path}")
        return 0

    parser.print_help()
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
