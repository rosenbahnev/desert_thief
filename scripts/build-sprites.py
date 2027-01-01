"""Build the game's sprite sheets in public/assets/ from the art packs in art-src/.

Usage: python scripts/build-sprites.py   (needs Pillow)

Each output sheet is a grid of small frames. A frame is cut from a source cell around the
character's pivot (the point on the floor between the feet), scaled down, and placed so the
pivot lands at (fw / 2, py) in the frame. The frame numbers must match SPRITES in
public/src/sprites.js. Every frame gets a dark 1 px outline so the characters stand out on any
background.
"""
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / 'art-src'
OUT = ROOT / 'public' / 'assets'

NINJA = ART / 'cyberpunk-ninja'
THIEF = ART / 'thief.png'
GOBLIN = ART / 'character-goblin' / 'sheets'
ORC = ART / 'character-orc' / 'sheets'
# Not in git (only the built boss.png is): put the downloaded pack here.
# Boss: Demon Slime by chierit, CC BY 4.0, https://chierit.itch.io/boss-demon-slime
DEMON = ART / 'boss-demon' / 'spritesheets' / 'demon_slime_FREE_v1.0_288x160_spritesheet.png'


def ninja(name, frame):
    # 256x256 cells, 8 per row, pivot (128, 224)
    return NINJA / f'cyberpunk-ninja-{name}.png', (frame % 8) * 256, (frame // 8) * 256, 128, 224, False


def thief(row, frame):
    # 320x320 cells, one animation per row, pivot (131, 300). Rows: 0 idle (6), 1 run (8),
    # 2 jump (4: two rising, two falling), 3 attack (8), 4 extra poses (3).
    return THIEF, frame * 320, row * 320, 131, 300, False


def demon(row, frame):
    # 288x160 cells, one animation per row, pivot (146, 159). The demon faces left, so its
    # frames are mirrored (flip=True) to face right like the other sheets.
    return DEMON, frame * 288, row * 160, 146, 159, True


def side(folder, character, anim, frame):
    # Grab3D side-view sheets: 256x256 cells, row 0 faces right (E), pivot (128, 224)
    return folder / f'{character}_side_{anim}.png', frame * 256, 0, 128, 224, False


SHEETS = {
    # Thief: about 222 px tall in the source, 44 px in the game. The frame is roomy because
    # the scimitar swing reaches far in front of and above the thief.
    'player.png': dict(
        fw=72, fh=64, py=57, scale=0.2, columns=8,
        frames=[(i, thief(0, i)) for i in range(6)]                 # 0-5 idle
        + [(8 + i, thief(1, i)) for i in range(8)]                  # 8-15 run
        + [(16 + i, thief(2, i)) for i in range(4)]                 # 16-17 jump, 18-19 fall
        + [(24 + i, thief(3, 2 + i)) for i in range(4)],            # 24-27 attack (the strike)
    ),
    # Goblin: 73 px tall in the source, 40 px in the game (guard hitbox is 40 tall).
    'guard.png': dict(
        fw=36, fh=44, py=41, scale=0.55, columns=12,
        frames=[(i, side(GOBLIN, 'goblin', 'walk', i)) for i in range(12)]   # 0-11 walk
        + [(12 + i, side(GOBLIN, 'goblin', 'run', i)) for i in range(8)],    # 12-19 run (chase)
    ),
    # Orc: 128 px tall in the source, 46 px in the game. The pack has no throw animation,
    # so the throw uses two arm-swing frames from the walk cycle.
    'thrower.png': dict(
        fw=40, fh=48, py=47, scale=0.36, columns=4,
        frames=[(0, side(ORC, 'orc', 'idle', 0))]                            # 0 idle
        + [(1, side(ORC, 'orc', 'walk', 3)), (2, side(ORC, 'orc', 'walk', 9))],  # 1-2 throw
    ),
    # Demon slime boss: 107 px tall in the source (with its flames), 80 px in the game, over a
    # 48x64 hitbox. The frame is wide because the cleave swings far in front of the demon.
    'boss.png': dict(
        fw=190, fh=90, py=88, scale=0.75, columns=8,
        frames=[(i, demon(0, i)) for i in range(6)]                  # 0-5 idle
        + [(8 + i, demon(2, i)) for i in range(15)]                  # 8-22 cleave (cast)
        # 24-33 vulnerable: the take-hit frames, each once with a bright glow and once without,
        # so the demon flashes while the player can hurt it
        + [(24 + 2 * i + k, demon(3, i), glow) for i in range(5) for k, glow in enumerate((True, False))],
    ),
}

OUTLINE = (20, 12, 8)  # near-black, slightly warm
GLOW = (255, 236, 90)   # bright yellow: "hit me now"


def ring(frame, color, size):
    # The solid part of the sprite grown by (size - 1) / 2 px, filled with one colour.
    solid = frame.getchannel('A').point(lambda a: 255 if a > 96 else 0)
    out = Image.new('RGBA', frame.size, color + (0,))
    out.putalpha(solid.filter(ImageFilter.MaxFilter(size)))
    return out


def add_outline(frame, glow=False):
    # Dark 1 px outline behind the frame; with glow, a white-hot halo (white inside, yellow
    # outside) around that.
    out = Image.new('RGBA', frame.size, (0, 0, 0, 0))
    if glow:
        out.alpha_composite(ring(frame, GLOW, 9))
        out.alpha_composite(ring(frame, (255, 255, 255), 5))
    out.alpha_composite(ring(frame, OUTLINE, 3))
    out.alpha_composite(frame)
    return out


cache = {}
for out_name, s in SHEETS.items():
    fw, fh, py, scale, cols = s['fw'], s['fh'], s['py'], s['scale'], s['columns']
    rows = max(f[0] for f in s['frames']) // cols + 1
    sheet = Image.new('RGBA', (fw * cols, fh * rows), (0, 0, 0, 0))
    for index, (path, cx, cy, px, pyy, flip), *glow in s['frames']:
        if path not in cache:
            cache[path] = Image.open(path).convert('RGBA')
        # source box that maps onto the output frame, with the pivot at (fw/2, py)
        x0 = cx + px - (fw / 2) / scale
        y0 = cy + pyy - py / scale
        box = (x0, y0, x0 + fw / scale, y0 + fh / scale)
        # crop first (it pads with transparency past the sheet's edges), then scale
        ix, iy = int(box[0]) - 1, int(box[1]) - 1
        area = cache[path].crop((ix, iy, int(box[2]) + 2, int(box[3]) + 2))
        frame = area.resize((fw, fh), Image.LANCZOS,
                            box=(box[0] - ix, box[1] - iy, box[2] - ix, box[3] - iy))
        if flip:
            frame = frame.transpose(Image.FLIP_LEFT_RIGHT)  # the pivot is centred, so it stays put
        frame = add_outline(frame, glow=bool(glow and glow[0]))
        sheet.paste(frame, ((index % cols) * fw, (index // cols) * fh))
    sheet.save(OUT / out_name, optimize=True)
    print(f'wrote public/assets/{out_name} ({sheet.width}x{sheet.height}, frames {fw}x{fh})')
