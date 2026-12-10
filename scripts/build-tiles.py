"""Build public/assets/tiles.png from the desert pack in art-src/desert-pack/.

Usage: python scripts/build-tiles.py   (needs Pillow and numpy)

The pack (Tio Aimar, CC0) only ships a preview sheet: 128x128 tiles on a flat light-blue
background, 136 px apart. Tiles are cut from it, the background is made transparent and
everything is scaled to 32x32. The pack has no rope or hot coals, so those two are simple
drawn placeholders until real art is found.

Frame numbers (4 per row, 32x32) must match TILE_INDEX / TILE_VARIANT in public/src/render.js:
  0 ground with sand top   1 awning (middle)   2 rope (placeholder)   3 hot coals (placeholder)
  4 ground fill            5 awning left end   6 awning right end
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PACK = ROOT / 'art-src' / 'desert-pack' / 'preview.png'
OUT = ROOT / 'public' / 'assets' / 'tiles.png'

T = 32          # game tile
SRC = 128       # pack tile
BG = np.array([163, 208, 226])  # preview background


def cell(col, row, h=SRC):
    # top-left of pack tile (col, row) in the preview sheet
    x, y = 16 + col * 136, 144 + row * 136
    return src.crop((x, y, x + SRC, y + h))


def key_out(img):
    # light-blue background -> transparent; soft edge for the anti-aliased border pixels
    a = np.asarray(img).copy()
    dist = np.abs(a[..., :3].astype(int) - BG).sum(axis=2)
    a[..., 3] = np.clip((dist - 12) * 255 // 48, 0, 255).astype(np.uint8)
    return Image.fromarray(a)


def shrink(img):
    return img.resize((T, img.height * T // SRC), Image.LANCZOS)


src = Image.open(PACK).convert('RGBA')
sheet = Image.new('RGBA', (4 * T, 2 * T), (0, 0, 0, 0))


def put(index, img):
    sheet.alpha_composite(img, ((index % 4) * T, (index // 4) * T))


# 0: ground with its sand top (square on both sides, wave period 64 so it tiles sideways)
top = cell(1, 0)
put(0, shrink(top))

# 4: ground fill. The wave pattern below the sand top repeats every 32 px, so the top
# tile's last 32 rows, stacked 4 times, continue it seamlessly downwards.
band = top.crop((0, SRC - 32, SRC, SRC))
fill = Image.new('RGBA', (SRC, SRC))
for k in range(4):
    fill.paste(band, (0, k * 32))
put(4, shrink(fill))

# 1, 5, 6: awning = the thin 64 px platform, drawn in the top half of the tile
put(1, shrink(key_out(cell(5, 0, 64))))   # square sides: middle
put(5, shrink(key_out(cell(5, 1, 64))))   # rounded left end
put(6, shrink(key_out(cell(6, 0, 64))))   # rounded right end

# 2: rope placeholder: a twisted tan rope down the middle
rope = Image.new('RGBA', (T, T), (0, 0, 0, 0))
d = ImageDraw.Draw(rope)
d.rectangle((13, 0, 18, T - 1), fill=(60, 38, 20))           # dark outline
d.rectangle((14, 0, 17, T - 1), fill=(196, 160, 98))         # rope
for y in range(-4, T, 6):                                     # twist marks
    d.line((14, y + 4, 17, y), fill=(140, 104, 56), width=1)
put(2, rope)

# 3: hot coals placeholder: dark lumps with a glowing core and a few sparks
coals = Image.new('RGBA', (T, T), (0, 0, 0, 0))
d = ImageDraw.Draw(coals)
d.rectangle((0, 24, T - 1, T - 1), fill=(48, 18, 12))
for x, w in ((-3, 12), (7, 11), (16, 12), (25, 11)):
    d.ellipse((x, 16, x + w, 30), fill=(70, 26, 16), outline=(30, 10, 6))
    d.ellipse((x + 3, 20, x + w - 3, 27), fill=(230, 80, 20))
    d.ellipse((x + 5, 22, x + w - 5, 25), fill=(255, 200, 60))
for x, y in ((6, 11), (15, 7), (23, 12), (28, 6), (10, 4)):
    d.rectangle((x, y, x + 1, y + 1), fill=(255, 150, 40))
put(3, coals)

sheet.save(OUT, optimize=True)
print(f'wrote public/assets/tiles.png ({sheet.width}x{sheet.height}, tiles {T}x{T})')
