"""Build public/assets/coals.png: an animated hot-coals tile, drawn from code.

Usage: python scripts/build-coals.py   (needs Pillow)

FRAMES frames of 32x48 side by side, looping seamlessly. The bottom 32 px cover the '^' tile
(a bed of glowing coal lumps); the top 16 px hold the flames and sparks that rise out of it,
drawn above the tile. Every moving part uses a whole number of cycles per loop, so the last
frame leads straight back into the first. COAL_FRAMES in public/src/render.js must match.
"""
import math
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'assets' / 'coals.png'

FRAMES = 8
FW, FH = 32, 48
S = 4                       # drawn at 4x, then scaled down for smooth edges
TOP = 16                    # rows above the tile
OUTLINE = (30, 10, 6)

rng = random.Random(3)
# coal lumps: x, y (top), width, height, glow phase; back row first
LUMPS = [(-4, 37, 12, 9, 0.0), (6, 35, 11, 10, 0.3), (15, 36, 11, 9, 0.6), (24, 35, 12, 10, 0.15),
         (1, 41, 11, 8, 0.45), (11, 40, 12, 8, 0.8), (21, 41, 11, 8, 0.05), (29, 40, 10, 8, 0.7)]
# flame tongues: centre x, base width, height, phase, speed (whole cycles per loop)
FLAMES = [(4, 11, 14, 0.0, 1), (12, 12, 19, 0.35, 2), (20, 11, 15, 0.7, 1), (28, 11, 17, 0.2, 2)]
# sparks: x, phase, drift
SPARKS = [(rng.uniform(3, 29), i / 6 + rng.uniform(0, 0.1), rng.uniform(-3, 3)) for i in range(6)]


def wave(phase, f, cycles=1):
    return math.sin(2 * math.pi * (cycles * f / FRAMES + phase))


def p(v):
    return round(v * S)


def lerp(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def flame(d, cx, bw, h, color):
    # A tongue of fire: wide round base, pointed top that leans with the flicker.
    base = TOP + 22
    pts = []
    n = 16
    for i in range(n + 1):
        s = i / n
        r = bw / 2 * math.sin(math.pi * (0.5 + 0.5 * s)) ** 0.7 * (1 - s) ** 0.6
        pts.append((cx + r, base - s * h))
    pts += [(2 * cx - x, y) for x, y in reversed(pts)]
    d.polygon([(p(x), p(y)) for x, y in pts], fill=color)


def frame(f):
    img = Image.new('RGBA', (FW * S, FH * S), (0, 0, 0, 0))

    # warm glow over the pit
    glow = Image.new('RGBA', img.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    a = int(110 + 30 * wave(0, f, 2))
    gd.ellipse([p(-6), p(TOP + 10), p(FW + 6), p(FH + 8)], fill=(255, 120, 30, a))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(p(4))))

    d = ImageDraw.Draw(img)
    # flames behind the front lumps: outer red, middle orange, yellow core
    for cx, bw, h, ph, sp in FLAMES:
        k = 0.75 + 0.25 * wave(ph, f, sp)
        sway = 1.2 * wave(ph + 0.25, f, sp)
        flame(d, cx + sway, bw, h * k, (220, 60, 20))
        flame(d, cx + sway * 0.7, bw * 0.7, h * k * 0.7, (255, 140, 30))
        flame(d, cx + sway * 0.4, bw * 0.4, h * k * 0.45, (255, 230, 120))

    # dark ash bed along the bottom of the tile
    d.rectangle([0, p(FH - 5), p(FW), p(FH)], fill=(44, 16, 10))

    # coal lumps with pulsing cores
    for x, y, w, h, ph in LUMPS:
        heat = 0.5 + 0.5 * wave(ph, f)
        d.ellipse([p(x), p(y), p(x + w), p(y + h)], fill=(66, 24, 14), outline=OUTLINE, width=S)
        core = lerp((170, 40, 14), (255, 110, 24), heat)
        d.ellipse([p(x + 2.5), p(y + 2.5), p(x + w - 2.5), p(y + h - 2)], fill=core)
        hot = lerp((230, 90, 20), (255, 225, 110), heat)
        d.ellipse([p(x + 4), p(y + 4), p(x + w - 4), p(y + h - 3.5)], fill=hot)

    # sparks rising and fading
    for x, ph, drift in SPARKS:
        t = (f / FRAMES + ph) % 1
        sx = x + drift * t
        sy = TOP + 20 - t * 30
        if sy < 1:
            continue
        col = lerp((255, 240, 150), (255, 110, 30), t)
        r = 1.3 - 0.5 * t
        d.ellipse([p(sx - r), p(sy - r), p(sx + r), p(sy + r)], fill=col)

    return img.resize((FW, FH), Image.LANCZOS)


def main():
    sheet = Image.new('RGBA', (FW * FRAMES, FH), (0, 0, 0, 0))
    for f in range(FRAMES):
        sheet.alpha_composite(frame(f), (f * FW, 0))
    sheet.save(OUT, optimize=True)
    print(f'wrote public/assets/coals.png ({sheet.width}x{sheet.height}, {FRAMES} frames {FW}x{FH})')


if __name__ == '__main__':
    main()
