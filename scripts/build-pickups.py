"""Build public/assets/pickups.png: animated gem, heart and checkpoint, drawn from code.

Usage: python scripts/build-pickups.py   (needs Pillow)

One row per animation, FRAMES frames of 32x48 each, looping seamlessly (every moving part
makes a whole number of cycles per loop). PICKUP_SPRITES in public/src/render.js must match.
  row 0 gem                 bobs, a glint sweeps across it, a sparkle blinks
  row 1 heart               beats (a double pulse)
  row 2 checkpoint (cold)   a bronze brazier on a stand, a thin wisp of smoke
  row 3 checkpoint (lit)    the same brazier burning, with flickering flames and a glow
Gem and heart are drawn around the cell centre (16, 24). The brazier stands on row BASE.
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'assets' / 'pickups.png'

FRAMES = 8
FW, FH = 32, 48
S = 4                       # drawn at 4x, then scaled down for smooth edges
CX, CY = 16, 24             # cell centre
BASE = 40                   # brazier's feet (the checkpoint's hitbox bottom)
OUTLINE = (28, 14, 20)


def p(v):
    return round(v * S)


def wave(f, phase=0.0, cycles=1):
    return math.sin(2 * math.pi * (cycles * f / FRAMES + phase))


def lerp(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def poly(d, pts, fill, outline=None, width=1.0):
    d.polygon([(p(x), p(y)) for x, y in pts], fill=fill)
    if outline:
        d.line([(p(x), p(y)) for x, y in pts + pts[:1]], fill=outline, width=p(width), joint='curve')


def sparkle(d, x, y, r, color):
    d.polygon([(p(x), p(y - r)), (p(x + r * 0.25), p(y)), (p(x), p(y + r)), (p(x - r * 0.25), p(y))], fill=color)
    d.polygon([(p(x - r), p(y)), (p(x), p(y + r * 0.25)), (p(x + r), p(y)), (p(x), p(y - r * 0.25))], fill=color)


def glow(img, x, y, r, color, alpha):
    g = Image.new('RGBA', img.size, (0, 0, 0, 0))
    ImageDraw.Draw(g).ellipse([p(x - r), p(y - r), p(x + r), p(y + r)], fill=color + (alpha,))
    img.alpha_composite(g.filter(ImageFilter.GaussianBlur(p(r / 2.5))))


def gem(f):
    img = Image.new('RGBA', (FW * S, FH * S), (0, 0, 0, 0))
    cy = CY + 1.5 * wave(f)
    glow(img, CX, cy, 9, (0, 229, 255), 90)
    d = ImageDraw.Draw(img)
    w, top, mid, bot = 8, cy - 7, cy - 2, cy + 8
    girdle = [(CX - w, mid), (CX - w * 0.55, top), (CX + w * 0.55, top), (CX + w, mid), (CX, bot)]
    poly(d, girdle, (0, 150, 200), OUTLINE, 1.2)
    # facets: crown (top band) light, pavilion (lower point) in three tones
    poly(d, [(CX - w * 0.55, top), (CX + w * 0.55, top), (CX + w * 0.3, mid), (CX - w * 0.3, mid)], (150, 245, 255))
    poly(d, [(CX - w, mid), (CX - w * 0.55, top), (CX - w * 0.3, mid)], (60, 210, 240))
    poly(d, [(CX + w, mid), (CX + w * 0.55, top), (CX + w * 0.3, mid)], (30, 180, 225))
    poly(d, [(CX - w, mid), (CX - w * 0.3, mid), (CX, bot)], (0, 200, 240))
    poly(d, [(CX - w * 0.3, mid), (CX + w * 0.3, mid), (CX, bot)], (0, 229, 255))
    poly(d, [(CX + w * 0.3, mid), (CX + w, mid), (CX, bot)], (0, 140, 190))
    d.line([(p(x), p(y)) for x, y in girdle + girdle[:1]], fill=OUTLINE, width=p(1.2), joint='curve')
    # glint: a white bar that sweeps left to right over half the loop
    t = f / FRAMES * 2
    if t < 1:
        gx = CX - w + t * 2 * w
        glint = Image.new('RGBA', img.size, (0, 0, 0, 0))
        ImageDraw.Draw(glint).polygon([(p(gx - 1), p(top)), (p(gx + 1.5), p(top)), (p(gx - 2), p(bot)), (p(gx - 4.5), p(bot))],
                                      fill=(255, 255, 255, 170))
        mask = Image.new('L', img.size, 0)
        ImageDraw.Draw(mask).polygon([(p(x), p(y)) for x, y in girdle], fill=255)
        img.paste(glint, (0, 0), Image.composite(glint.getchannel('A'), Image.new('L', img.size, 0), mask))
    # sparkle blinks at the top right
    r = max(0.0, 4 * wave(f, 0.25))
    if r > 0.5:
        sparkle(d, CX + 6, top - 1, r, (255, 255, 255))
    return img


def heart(f):
    img = Image.new('RGBA', (FW * S, FH * S), (0, 0, 0, 0))
    # double beat: two quick swells, then rest
    beat = [1.0, 1.18, 1.04, 1.14, 1.0, 1.0, 1.0, 1.0][f]
    glow(img, CX, CY, 8 * beat, (255, 80, 130), int(60 + 80 * (beat - 1) / 0.18))
    d = ImageDraw.Draw(img)
    k = 7.5 * beat
    pts = []
    for i in range(48):
        t = i / 48 * 2 * math.pi
        x = 16 * math.sin(t) ** 3
        y = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((CX + x / 16 * k, CY - 1 - y / 16 * k))
    poly(d, pts, (230, 40, 80), OUTLINE, 1.2)
    # shine on the upper left lobe
    d.ellipse([p(CX - k * 0.75), p(CY - k * 0.7), p(CX - k * 0.3), p(CY - k * 0.3)], fill=(255, 170, 190))
    return img


def brazier(d):
    bronze, dark, light = (176, 110, 48), (110, 62, 28), (222, 168, 90)
    # three-legged stand
    for x0, x1 in ((CX - 2, CX - 7), (CX + 2, CX + 7), (CX, CX)):
        d.line([(p(x0), p(BASE - 13)), (p(x1), p(BASE))], fill=OUTLINE, width=p(3))
        d.line([(p(x0), p(BASE - 13)), (p(x1), p(BASE))], fill=dark, width=p(1.5))
    d.ellipse([p(CX - 4), p(BASE - 15), p(CX + 4), p(BASE - 11)], fill=dark, outline=OUTLINE, width=p(0.8))
    # bowl
    bowl = [(CX - 10, BASE - 24), (CX + 10, BASE - 24), (CX + 7, BASE - 16), (CX - 7, BASE - 16)]
    poly(d, bowl, bronze, OUTLINE, 1.2)
    d.line([(p(CX - 8), p(BASE - 20)), (p(CX + 8), p(BASE - 20))], fill=dark, width=p(1.2))
    d.line([(p(CX - 7), p(BASE - 22.5)), (p(CX - 4), p(BASE - 17))], fill=light, width=p(1))
    # rim
    d.rounded_rectangle([p(CX - 11.5), p(BASE - 26), p(CX + 11.5), p(BASE - 23)], radius=p(1.5),
                        fill=light, outline=OUTLINE, width=p(1))


def flame(d, cx, base, bw, h, color):
    pts = []
    for i in range(17):
        s = i / 16
        r = bw / 2 * math.sin(math.pi * (0.5 + 0.5 * s)) ** 0.7 * (1 - s) ** 0.6
        pts.append((cx + r, base - s * h))
    pts += [(2 * cx - x, y) for x, y in reversed(pts)]
    poly(d, pts, color)


def checkpoint(f, lit):
    img = Image.new('RGBA', (FW * S, FH * S), (0, 0, 0, 0))
    rim = BASE - 25
    if lit:
        glow(img, CX, rim - 2, 9, (255, 150, 40), int(120 + 30 * wave(f, 0, 2)))
    d = ImageDraw.Draw(img)
    if lit:
        for cx, bw, h, ph, sp in ((CX - 5, 9, 8, 0.0, 1), (CX, 11, 12, 0.4, 2), (CX + 5, 9, 9, 0.7, 1)):
            k = 0.8 + 0.2 * wave(f, ph, sp)
            sway = 1.0 * wave(f, ph + 0.25, sp)
            flame(d, cx + sway, rim + 1, bw, h * k, (220, 60, 20))
            flame(d, cx + sway * 0.7, rim + 1, bw * 0.7, h * k * 0.7, (255, 150, 30))
            flame(d, cx + sway * 0.4, rim + 1, bw * 0.4, h * k * 0.45, (255, 235, 130))
        for ph in (0.0, 0.45):
            t = (f / FRAMES + ph) % 1
            r = 1.1 - 0.5 * t
            sx, sy = CX - 3 + 7 * ph + 2 * t, rim - 6 - t * 8
            d.ellipse([p(sx - r), p(sy - r), p(sx + r), p(sy + r)], fill=lerp((255, 240, 150), (255, 110, 30), t))
    else:
        # cold ash and a thin wisp of smoke curling up
        d.ellipse([p(CX - 8), p(rim - 1.5), p(CX + 8), p(rim + 2)], fill=(90, 80, 80))
        smoke = Image.new('RGBA', img.size, (0, 0, 0, 0))
        sd = ImageDraw.Draw(smoke)
        for i in range(3):
            t = (f / FRAMES + i / 3) % 1
            sx = CX + 2.5 * math.sin(2 * math.pi * (t * 1.5 + i / 3))
            sy = rim - 2 - t * 18
            r = 1.5 + 2 * t
            sd.ellipse([p(sx - r), p(sy - r), p(sx + r), p(sy + r)], fill=(200, 190, 200, int(120 * (1 - t))))
        img.alpha_composite(smoke.filter(ImageFilter.GaussianBlur(p(0.8))))
    brazier(d)
    return img


def main():
    rows = [gem, heart, lambda f: checkpoint(f, False), lambda f: checkpoint(f, True)]
    sheet = Image.new('RGBA', (FW * FRAMES, FH * len(rows)), (0, 0, 0, 0))
    for r, draw in enumerate(rows):
        for f in range(FRAMES):
            sheet.alpha_composite(draw(f).resize((FW, FH), Image.LANCZOS), (f * FW, r * FH))
    sheet.save(OUT, optimize=True)
    print(f'wrote public/assets/pickups.png ({sheet.width}x{sheet.height}, frames {FW}x{FH})')


if __name__ == '__main__':
    main()
