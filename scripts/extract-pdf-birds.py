#!/usr/bin/env python3
"""
Deterministic spatial extraction of all 24 embedded bird species photographs
from page 2 (index 1) of the official Orán birdwatching brochure PDF.

Source PDF (read-only):
  MATERIAL/Brown and Cream Educational Illustrated Birds Birdwatching Guide Brochure.pdf

Output:
  public/images/oran/birds/<species-id>.webp (quality=84, max width 480px)
"""

from __future__ import annotations

import io
import math
import sys
import unicodedata
from pathlib import Path

import pymupdf
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = (
    REPO_ROOT
    / "MATERIAL"
    / "Brown and Cream Educational Illustrated Birds Birdwatching Guide Brochure.pdf"
)
OUTPUT_DIR = REPO_ROOT / "public" / "images" / "oran" / "birds"
PAGE_INDEX = 1  # Page 2 (0-indexed)
MAX_WIDTH = 480
WEBP_QUALITY = 84

# Canonical mapping of the 24 species IDs in src/data/birds.ts to distinctive
# normalized caption tokens appearing in the brochure's page 2 text blocks.
# Note: The source PDF contains minor typos ("PAVA DE MONTE YUNGUÑA",
# "Raaphastos toco") which are matched faithfully here without altering the PDF.
SPECIES_CAPTION_TOKENS: list[tuple[str, list[str]]] = [
    ("aguila-poma", ["aguila poma", "spizaetus"]),
    ("bailarin-yungueno", ["bailarin yungueno", "chiroxiphia boliviana"]),
    ("chiripepe-cabeza-parda", ["chiripepe cabeza parda", "pyrrhura molinae"]),
    ("maracana-cuello-dorado", ["maracana cuello", "primolius"]),
    ("aguila-viuda", ["aguila viuda", "spizaetus"]),
    ("yeruti-yunguena", ["yeruti yunguena", "leptotila megalura"]),
    ("pava-de-monte-yunguena", ["pava de monte", "penelope bridgesi"]),
    ("yapu", ["yapu", "psarocolius"]),
    ("milano-pico-garfio", ["milano pico garfio", "chondrohierax uncinatus"]),
    ("pato-de-torrente", ["pato de torrente", "merganetta armata"]),
    ("surucua-aurora", ["surucua aurora", "trogon"]),
    ("frutero-yungueno", ["frutero yungueno"]),
    ("carpintero-dorado-gris", ["carpintero dorado gris"]),
    ("burgo", ["burgo", "momotus"]),
    ("jote-real", ["jote real", "sarcoramphus papa"]),
    ("halcon-negro-chico", ["halcon negro"]),
    ("picaflor-enano", ["picaflor enano", "microstilbon burmeisteri"]),
    ("tucan-grande", ["tucan grande", "raaphastos toco"]),
    ("hornerito-copeton", ["hornerito copeton", "furnarius cristatus"]),
    ("martineta-chaquena", ["martineta chaquena", "eudromia formosa"]),
    ("nacunda", ["nacunda", "chordeiles nacunda"]),
    ("mosqueta-boreal", ["mosqueta boreal", "empidonax alnorum"]),
    ("zorzalito-boreal", ["zorzalito boreal", "catharus ustulatus"]),
    ("playero-zancudo", ["playero zancudo", "calidris himantopus"]),
]


def normalize_text(value: str) -> str:
    """Lowercase and strip diacritics for accent-insensitive text matching."""
    decomposed = unicodedata.normalize("NFD", value.lower())
    without_accents = "".join(
        ch for ch in decomposed if unicodedata.category(ch) != "Mn"
    )
    return " ".join(without_accents.split())


def identify_species_caption(text: str) -> str | None:
    """Return canonical species slug if the text block is a species caption."""
    normalized = normalize_text(text)
    for slug, tokens in SPECIES_CAPTION_TOKENS:
        if all(token in normalized for token in tokens):
            return slug
    return None


def is_bird_photo_bbox(bbox: tuple[float, float, float, float]) -> bool:
    """
    Filter page 2 embedded images to the 24 bird species photos.
    Excludes full-page background textures, decorative footers, the ecoregion map,
    and the eBird QR code on the left column (x0 < 280).
    """
    x0, y0, x1, y1 = bbox
    width = x1 - x0
    height = y1 - y0
    return (
        x0 >= 280.0
        and y0 >= 0.0
        and y1 <= 565.0
        and 60.0 <= width <= 130.0
        and 60.0 <= height <= 130.0
    )


def caption_distance(
    img_bbox: tuple[float, float, float, float],
    txt_bbox: tuple[float, float, float, float],
) -> float:
    """
    Compute spatial matching score between an image bbox and a caption text block.
    23 species have captions immediately below the photo; Ñacundá sits to the left
    of its caption (immediately right of the photo).
    """
    ix0, iy0, ix1, iy1 = img_bbox
    tx0, ty0, tx1, ty1 = txt_bbox
    icx, icy = (ix0 + ix1) / 2.0, (iy0 + iy1) / 2.0
    tcx, tcy = (tx0 + tx1) / 2.0, (ty0 + ty1) / 2.0

    # Primary layout: caption immediately below image
    dy_below = ty0 - iy1
    dx_center = abs(tcx - icx)
    if -12.0 <= dy_below <= 28.0 and dx_center <= 55.0:
        return math.hypot(dx_center, max(0.0, dy_below))

    # Secondary layout (Ñacundá): caption immediately to the right of image
    dx_right = tx0 - ix1
    dy_center = abs(tcy - icy)
    if -10.0 <= dx_right <= 35.0 and dy_center <= 40.0:
        return 100.0 + math.hypot(max(0.0, dx_right), dy_center)

    return float("inf")


def extract_webp_image(doc: pymupdf.Document, xref: int, dest_path: Path) -> int:
    """Extract embedded image by xref, convert to RGB WebP, and return byte size."""
    extracted = doc.extract_image(xref)
    if extracted and extracted.get("image"):
        with Image.open(io.BytesIO(extracted["image"])) as img:
            rgb_img = img.convert("RGB")
            if rgb_img.width > MAX_WIDTH:
                ratio = MAX_WIDTH / float(rgb_img.width)
                new_height = max(1, round(rgb_img.height * ratio))
                rgb_img = rgb_img.resize(
                    (MAX_WIDTH, new_height), Image.Resampling.LANCZOS
                )
            rgb_img.save(dest_path, format="WEBP", quality=WEBP_QUALITY, method=6)
    else:
        pix = pymupdf.Pixmap(doc, xref)
        if pix.n - pix.alpha >= 4:
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        with Image.open(io.BytesIO(pix.tobytes("png"))) as img:
            rgb_img = img.convert("RGB")
            if rgb_img.width > MAX_WIDTH:
                ratio = MAX_WIDTH / float(rgb_img.width)
                new_height = max(1, round(rgb_img.height * ratio))
                rgb_img = rgb_img.resize(
                    (MAX_WIDTH, new_height), Image.Resampling.LANCZOS
                )
            rgb_img.save(dest_path, format="WEBP", quality=WEBP_QUALITY, method=6)

    return dest_path.stat().st_size


def main() -> int:
    if not PDF_PATH.exists():
        print(f"ERROR: Source PDF not found: {PDF_PATH}", file=sys.stderr)
        return 1

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    doc = pymupdf.open(PDF_PATH)
    try:
        page = doc[PAGE_INDEX]

        # 1. Collect all 24 bird image bounding boxes
        bird_images = [
            info
            for info in page.get_image_info(xrefs=True)
            if is_bird_photo_bbox(tuple(info["bbox"]))
        ]

        if len(bird_images) != 24:
            print(
                f"ERROR: Expected 24 bird images on page 2, found {len(bird_images)}",
                file=sys.stderr,
            )
            return 1

        # 2. Locate all 24 species caption anchor blocks on page 2
        caption_anchors: dict[str, tuple[float, float, float, float]] = {}
        for block in page.get_text("blocks"):
            text = block[4].strip()
            if not text:
                continue
            slug = identify_species_caption(text)
            if slug and slug not in caption_anchors:
                caption_anchors[slug] = (block[0], block[1], block[2], block[3])

        missing_captions = {
            slug for slug, _ in SPECIES_CAPTION_TOKENS if slug not in caption_anchors
        }
        if missing_captions:
            print(
                f"ERROR: Missing caption blocks for species: {sorted(missing_captions)}",
                file=sys.stderr,
            )
            return 1

        # 3. Deterministically match each bird image bbox to its nearest caption block
        matched: dict[str, dict] = {}
        for img_info in bird_images:
            img_bbox = tuple(img_info["bbox"])
            best_slug: str | None = None
            best_dist = float("inf")
            for slug, txt_bbox in caption_anchors.items():
                dist = caption_distance(img_bbox, txt_bbox)
                if dist < best_dist:
                    best_dist = dist
                    best_slug = slug

            if best_slug is None or math.isinf(best_dist):
                print(
                    f"ERROR: Could not match image xref={img_info['xref']} bbox={img_bbox}",
                    file=sys.stderr,
                )
                return 1
            if best_slug in matched:
                print(
                    f"ERROR: Duplicate match for species '{best_slug}' "
                    f"(xrefs {matched[best_slug]['xref']} and {img_info['xref']})",
                    file=sys.stderr,
                )
                return 1
            matched[best_slug] = img_info

        if len(matched) != 24:
            print(
                f"ERROR: Expected 24 unique matched species, got {len(matched)}",
                file=sys.stderr,
            )
            return 1

        # 4. Extract WebP images in canonical species order and print mapping table
        print(
            f"{'SPECIES':<26} | {'BBOX (x0,y0,x1,y1)':<27} | {'XREF':>4} | "
            f"{'OUTPUT FILE':<46} | {'SIZE':>8}"
        )
        print("-" * 123)

        max_kb = 0.0
        max_species = ""
        for slug, _ in SPECIES_CAPTION_TOKENS:
            info = matched[slug]
            xref = int(info["xref"])
            x0, y0, x1, y1 = info["bbox"]
            dest_path = OUTPUT_DIR / f"{slug}.webp"
            byte_size = extract_webp_image(doc, xref, dest_path)
            kb_size = byte_size / 1024.0
            if kb_size > max_kb:
                max_kb = kb_size
                max_species = slug

            rel_out = dest_path.relative_to(REPO_ROOT).as_posix()
            bbox_str = f"({x0:5.1f},{y0:5.1f},{x1:5.1f},{y1:5.1f})"
            print(
                f"{slug:<26} | {bbox_str:<27} | {xref:>4} | {rel_out:<46} | {kb_size:6.2f} KB"
            )

        print("-" * 123)
        print(
            f"Extracted {len(matched)} bird species WebP images. "
            f"Largest file: {max_species}.webp ({max_kb:.2f} KB)"
        )
        return 0
    finally:
        doc.close()


if __name__ == "__main__":
    raise SystemExit(main())
