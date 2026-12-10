"""Build public/assets/player.png from the Cyberpunk Ninja pack in art-src/.

Usage: python scripts/build-player-sprite.py   (needs Pillow)

The pack has one 256x256-cell sheet per animation. The game wants one small sheet:
8 columns of CELL x CELL frames. Frame order (matches SPRITES.player in public/src/sprites.js):
  0-11  idle  (idle 0-11)
  16-23 run   (run 0-7)
  24    jump  (jump 1, rising)
  25    fall  (jump 3, also used for climb: the pack has no climb animation)
  26-29 attack (slash 3-6, the strike)
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'art-src' / 'cyberpunk-ninja'
OUT = ROOT / 'public' / 'assets' / 'player.png'
SRC_CELL, SRC_COLS = 256, 8
CELL, COLS = 56, 8  # 256 * 56/256: the ninja (about 198 px tall) becomes about 43 px

# (index in the output sheet, source sheet, frame in that sheet)
LAYOUT = (
    [(i, 'idle', i) for i in range(12)]
    + [(16 + i, 'run', i) for i in range(8)]
    + [(24, 'jump', 1), (25, 'jump', 3)]
    + [(26 + i, 'slash', 3 + i) for i in range(4)]
)

sheets = {}
rows = max(i for i, _, _ in LAYOUT) // COLS + 1
out = Image.new('RGBA', (CELL * COLS, CELL * rows), (0, 0, 0, 0))
for index, name, frame in LAYOUT:
    if name not in sheets:
        sheets[name] = Image.open(SRC / f'cyberpunk-ninja-{name}.png').convert('RGBA')
    sx, sy = (frame % SRC_COLS) * SRC_CELL, (frame // SRC_COLS) * SRC_CELL
    cell = sheets[name].crop((sx, sy, sx + SRC_CELL, sy + SRC_CELL)).resize((CELL, CELL), Image.LANCZOS)
    out.paste(cell, ((index % COLS) * CELL, (index // COLS) * CELL))
out.save(OUT, optimize=True)
print(f'wrote {OUT.relative_to(ROOT)} ({out.width}x{out.height})')
