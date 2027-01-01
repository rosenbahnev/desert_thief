"""Build public/assets/bg.png: a desert city skyline at dusk, drawn from code.

Usage: python scripts/build-bg.py   (needs Pillow)

Layers, back to front: dusk sky with a low sun, far dunes, a hazy far skyline, the palace on
its hill, a mid skyline, and near rooftops with lit windows and palm trees. Far layers are
mixed towards the sky colour so the level in front stays easy to read. The game scales the
image to the view height and repeats it mirrored, so the edges need not match.
"""
import math
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'assets' / 'bg.png'

W, H = 1536, 832
S = 2                      # drawn at 2x, then scaled down for smooth edges
WW, HH = W * S, H * S

SKY = [(0.0, (34, 22, 66)), (0.35, (92, 44, 100)), (0.62, (196, 88, 96)),
       (0.8, (244, 150, 88)), (1.0, (252, 206, 130))]
HORIZON = 0.66             # sky gradient ends here (fraction of height)
SUN = (0.62, 0.55, 0.075)  # x, y, radius (fractions of width / height / width)
OUTLINE = (28, 14, 30)


def lerp(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def sky_color(f):
    f = min(max(f / HORIZON, 0), 1)
    for (f0, c0), (f1, c1) in zip(SKY, SKY[1:]):
        if f <= f1:
            return lerp(c0, c1, (f - f0) / (f1 - f0))
    return SKY[-1][1]


def px(v):
    return round(v * S)


def dome(d, cx, base, w, h, fill, outline=None):
    # Onion dome: a bulb wider than its base that narrows to a point, with a small spike.
    pts = []
    n = 24
    for i in range(n + 1):
        s = i / n
        r = w / 2 * (1 + 0.28 * math.sin(math.pi * min(s / 0.55, 1))) * (1 - s ** 1.8) ** 0.9
        pts.append((cx + r, base - s * h))
    pts += [(2 * cx - x, y) for x, y in reversed(pts)]
    d.polygon([(px(x), px(y)) for x, y in pts], fill=fill, outline=outline, width=S if outline else 0)
    d.line([(px(cx), px(base - h)), (px(cx), px(base - h - h * 0.25))], fill=outline or fill, width=px(1.5))


def minaret(d, cx, base, w, h, fill, outline=None):
    rect(d, cx - w / 2, base - h, cx + w / 2, base, fill, outline)
    rect(d, cx - w * 0.8, base - h * 0.72, cx + w * 0.8, base - h * 0.68, fill, outline)  # balcony
    dome(d, cx, base - h, w * 1.1, w * 1.6, fill, outline)


def rect(d, x0, y0, x1, y1, fill, outline=None):
    d.rectangle([px(x0), px(y0), px(x1), px(y1)], fill=fill, outline=outline, width=S if outline else 0)


def arch_window(d, x, y, w, h, fill):
    d.rectangle([px(x), px(y + w / 2), px(x + w), px(y + h)], fill=fill)
    d.ellipse([px(x), px(y), px(x + w), px(y + w)], fill=fill)


def skyline(d, rng, base, height, fill, outline=None, windows=None, density=1.0):
    # A row of flat-roofed houses, with the odd dome or minaret, from the left edge to the right.
    x = -20
    while x < W + 20:
        bw = rng.uniform(40, 110)
        bh = height * rng.uniform(0.45, 1.0)
        top = base - bh
        rect(d, x, top, x + bw, H, fill, outline)
        rect(d, x - 2, top - 4, x + bw + 2, top, fill, outline)  # roof lip
        roll = rng.random()
        if roll < 0.22:
            dome(d, x + bw / 2, top - 4, bw * 0.6, bw * 0.55, fill, outline)
        elif roll < 0.32:
            minaret(d, x + bw * rng.uniform(0.2, 0.8), top, 9, height * rng.uniform(0.5, 0.9), fill, outline)
        if windows:
            for wx in range(int(x + 8), int(x + bw - 12), 18):
                for wy in range(int(top + 12), int(base + 40), 30):
                    if rng.random() < 0.3 * density:
                        arch_window(d, wx, wy, 7, 12, windows)
        x += bw + rng.uniform(-6, 14)


def palm(d, x, base, h, fill):
    # A curved trunk and a crown of drooping fronds.
    top = (x + h * 0.18, base - h)
    steps = 12
    for i in range(steps):
        t0, t1 = i / steps, (i + 1) / steps
        p0 = (x + h * 0.18 * t0 ** 2, base - h * t0)
        p1 = (x + h * 0.18 * t1 ** 2, base - h * t1)
        d.line([(px(p0[0]), px(p0[1])), (px(p1[0]), px(p1[1]))], fill=fill, width=px(5 - 2 * t0))
    for a in range(8):
        ang = a / 8 * 2 * math.pi
        pts_up, pts_down = [], []
        for i in range(10):
            t = i / 9
            fx = top[0] + math.cos(ang) * h * 0.42 * t
            fy = top[1] + math.sin(ang) * h * 0.18 * t + h * 0.22 * t * t
            half = 5 * math.sin(math.pi * t) + 0.5
            pts_up.append((fx, fy - half))
            pts_down.append((fx, fy + half))
        d.polygon([(px(a_), px(b_)) for a_, b_ in pts_up + pts_down[::-1]], fill=fill)


def palace(d, cx, base, fill, outline, windows):
    # The Vizier's palace: a wide hall, a great central dome, side domes and four minarets.
    rect(d, cx - 150, base - 110, cx + 150, H, fill, outline)
    rect(d, cx - 95, base - 150, cx + 95, base - 110, fill, outline)
    dome(d, cx, base - 150, 150, 150, fill, outline)
    for side in (-1, 1):
        dome(d, cx + side * 115, base - 110, 56, 60, fill, outline)
        minaret(d, cx + side * 175, base, 16, 250, fill, outline)
        minaret(d, cx + side * 135, base, 12, 180, fill, outline)
    for i in range(7):
        arch_window(d, cx - 120 + i * 38, base - 88, 14, 30, windows)
    arch_window(d, cx - 22, base - 60, 44, 70, windows)  # great door


def layer():
    return Image.new('RGBA', (WW, HH), (0, 0, 0, 0))


def main():
    rng = random.Random(7)
    img = Image.new('RGBA', (WW, HH))
    d = ImageDraw.Draw(img)
    for y in range(HH):
        d.line([(0, y), (WW, y)], fill=sky_color(y / HH))

    # faint stars in the dark upper sky
    for _ in range(140):
        x, y = rng.uniform(0, W), rng.uniform(0, H * 0.3)
        b = rng.randint(120, 230)
        r = rng.choice((0.6, 0.6, 1.0))
        d.ellipse([px(x - r), px(y - r), px(x + r), px(y + r)], fill=(b, b, min(255, b + 20)))

    # sun with a soft glow
    sx, sy, sr = SUN[0] * W, SUN[1] * H, SUN[2] * W
    gr = px(sr * 4)
    fade = Image.radial_gradient('L').resize((gr * 2, gr * 2), Image.BILINEAR)
    fade = fade.point(lambda v: int(150 * max(0, 1 - v / 180) ** 2))  # bright centre, no edge
    glow = Image.new('RGBA', fade.size, (255, 214, 150, 0))
    glow.putalpha(fade)
    img.alpha_composite(glow, (px(sx) - gr, px(sy) - gr))
    d.ellipse([px(sx - sr), px(sy - sr), px(sx + sr), px(sy + sr)], fill=(255, 236, 180))

    # thin clouds across the sun
    clouds = layer()
    cd = ImageDraw.Draw(clouds)
    for _ in range(9):
        cx, cy = rng.uniform(0, W), rng.uniform(H * 0.18, H * 0.5)
        cw, ch = rng.uniform(160, 380), rng.uniform(6, 14)
        cd.ellipse([px(cx - cw / 2), px(cy - ch / 2), px(cx + cw / 2), px(cy + ch / 2)], fill=(255, 170, 150, 90))
    img.alpha_composite(clouds.filter(ImageFilter.GaussianBlur(px(3))))

    haze = sky_color(0.66)

    # far dunes
    dunes = layer()
    dd = ImageDraw.Draw(dunes)
    pts = [(0, H)]
    for i in range(0, W + 1, 8):
        y = H * 0.6 + 18 * math.sin(i / 170) + 10 * math.sin(i / 53 + 1.3)
        pts.append((i, y))
    pts.append((W, H))
    dd.polygon([(px(x), px(y)) for x, y in pts], fill=lerp(haze, (150, 70, 90), 0.35))
    img.alpha_composite(dunes)

    # far skyline, very hazy
    far = layer()
    skyline(ImageDraw.Draw(far), rng, H * 0.66, 70, lerp(haze, (120, 56, 96), 0.45))
    img.alpha_composite(far)

    # the palace on its hill
    mid = layer()
    md = ImageDraw.Draw(mid)
    hill = lerp(haze, (96, 44, 86), 0.6)
    md.ellipse([px(W * 0.18 - 330), px(H * 0.6), px(W * 0.18 + 330), px(H * 0.6 + 260)], fill=hill)
    palace(md, W * 0.18, H * 0.64, hill, None, (255, 196, 110))
    img.alpha_composite(mid)

    # mid skyline
    mid2 = layer()
    skyline(ImageDraw.Draw(mid2), rng, H * 0.74, 120, lerp(haze, (78, 36, 74), 0.72),
            windows=(250, 180, 96), density=0.6)
    img.alpha_composite(mid2)

    # near rooftops, darkest, with palms and a dark outline like the sprites
    near = layer()
    nd = ImageDraw.Draw(near)
    color = (54, 26, 56)
    for x in (120, 560, 900, 1340):
        palm(nd, x + rng.uniform(-40, 40), H * 0.86, rng.uniform(150, 200), (40, 20, 44))
    skyline(nd, rng, H * 0.9, 110, color, OUTLINE, windows=(255, 200, 110), density=0.8)
    img.alpha_composite(near)

    # a warm haze over the lower part of the picture ties the layers together
    fog = layer()
    fd = ImageDraw.Draw(fog)
    for y in range(int(HH * 0.55), HH):
        a = int(70 * (y / HH - 0.55) / 0.45)
        fd.line([(0, y), (WW, y)], fill=(120, 50, 70, a))
    img.alpha_composite(fog)

    img = img.resize((W, H), Image.LANCZOS).convert('RGB')
    img.save(OUT, optimize=True)
    print(f'wrote public/assets/bg.png ({W}x{H})')


if __name__ == '__main__':
    main()
