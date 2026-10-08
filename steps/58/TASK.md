# Step 58: Add free art

**Goal:** Real pixel art in place of the rectangles.

**Edit:** `public/src/assets.js`, `public/src/sprites.js`, `public/src/main.js`, `CREDITS.md`

## HUMAN: do this first
1. Download free pixel art with a license that allows publishing: **CC0** is best, CC-BY is fine
   with credit. Good sources:
   - https://kenney.nl/assets (everything is CC0)
   - https://opengameart.org (filter by license; search "desert", "arabian", "platformer")
   - https://itch.io/game-assets/free (check each license)
   - **Never** use ripped Sega or Disney sprites.
2. You need:
   - `player.png`: a hero sprite sheet (idle, run, jump, attack, ideally climb)
   - `guard.png`, `thrower.png`, `boss.png`: enemy sheets (any fitting characters)
   - `tiles.png`: exactly **4 tiles of 32×32 in one row** (128×32), in this order: ground,
     awning, rope, hot coals. Cut them out of a tileset with any image editor.
   - `bg.png`: a wide background image (desert city skyline), about 640×360 or wider
3. Put the files in `public/assets/`.
4. Create `CREDITS.md` with a `## License` section and one line per file: file name, author,
   license, URL.
5. For each sprite sheet, write down: frame width and height, frames per row, and which frame
   numbers (counting from 0, left to right, top to bottom) are each animation. Paste these notes
   into the prompt for the model.

## Instructions (model)
1. In `public/src/assets.js` set:
   ```js
   export const ASSET_MANIFEST = {
     player: 'assets/player.png',
     guard: 'assets/guard.png',
     thrower: 'assets/thrower.png',
     boss: 'assets/boss.png',
     tiles: 'assets/tiles.png',
     bg: 'assets/bg.png',
   };
   ```
   (Leave out entries for files the human doesn't have.)
2. In `public/src/sprites.js`, change `fw`, `fh`, `columns`, `start`, `frames` and `fps` to match
   the human's notes. Set `ox = Math.round((e.w - fw) / 2)` so the sprite is centered on the hitbox,
   and `oy = h - fh` so the feet line up with the bottom of the hitbox (h is 40 for player and
   guard, 32 for thrower, 64 for boss).
3. In `public/src/main.js`, import `{ loadImages, ASSET_MANIFEST }` from `./assets.js`. Before
   `startLoop`, add `const assets = await loadImages(ASSET_MANIFEST, Image);`, and change the
   render callback to `() => renderGame(ctx, game, assets)`.

## Check
`npm test` passes.

## Manual check
The sprites animate (idle, run, jump, attack, climb), face the way they move, and their feet stand
on the ground. If they float or sink, adjust `oy`.

## Done
Tick step 58 in STATUS.md and commit: `Step 58: Art`.
