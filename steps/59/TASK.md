# Step 59: Tileset and parallax background

**Goal:** Draw tiles from `tiles.png`, and draw a background that scrolls slower than the level (parallax).

**Edit:** `public/src/render.js`
**Read:** `public/src/animation.js`

## Instructions
In `public/src/render.js` (import `frameRect` from `./animation.js`):
1. Add `export const TILE_INDEX = { '#': 0, '=': 1, 'R': 2, '^': 3 };`
2. Change `drawLevel` to `drawLevel(ctx, level, cam, tileset = null)`. Inside the loop, for a
   non-`'.'` tile:
   ```js
   const px = tx * TILE - cam.x;
   const py = ty * TILE - cam.y;
   if (tileset && TILE_INDEX[ch] !== undefined) {
     const { sx, sy } = frameRect(TILE_INDEX[ch], TILE, TILE, 4);
     ctx.drawImage(tileset, sx, sy, TILE, TILE, px, py, TILE, TILE);
   } else {
     ctx.fillStyle = TILE_COLORS[ch] || '#ffffff';
     ctx.fillRect(px, py, TILE, TILE);
   }
   ```
3. Add:
   ```js
   export function parallaxX(camX, factor, width) {
     return -((camX * factor) % width);
   }

   export function drawParallax(ctx, img, cam, factor) {
     if (!img) return;
     const w = img.width || VIEW_W;
     for (let x = parallaxX(cam.x, factor, w); x < VIEW_W; x += w) {
       ctx.drawImage(img, x, 0, w, VIEW_H);
     }
   }
   ```
4. In `drawWorld`, right after `clearScreen(ctx);`:
   ```js
   drawParallax(ctx, assets.bg, cam, 0.3);
   drawLevel(ctx, world.level, cam, assets.tiles || null);
   ```
   (This replaces the old `drawLevel` call.)

## Check
`npm test` passes.

## Manual check
The ground uses the tile art, and the background scrolls slowly behind the level.

## Done
Tick step 59 in STATUS.md and commit: `Step 59: Tileset and parallax`.
