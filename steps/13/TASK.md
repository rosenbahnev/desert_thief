# Step 13: Draw the level

**Goal:** Draw the tiles the camera can see, as colored squares.

**Edit:** `public/src/render.js`
**Read:** `public/src/constants.js`, `public/src/level.js`

## Instructions
Add to `public/src/render.js` (keep `clearScreen`):
```js
export const TILE_COLORS = { '#': '#8b5a2b', '=': '#d9a441', 'R': '#c2b280', '^': '#ff4500' };
```
`export function drawLevel(ctx, level, cam)`:
- Import `TILE` (and the existing `VIEW_W`, `VIEW_H`) from `./constants.js`.
- Visible columns: `tx0 = Math.max(0, Math.floor(cam.x / TILE))` to
  `tx1 = Math.min(level.width - 1, Math.floor((cam.x + VIEW_W - 1) / TILE))`.
- Visible rows: `ty0 = Math.max(0, Math.floor(cam.y / TILE))` to
  `ty1 = Math.min(level.height - 1, Math.floor((cam.y + VIEW_H - 1) / TILE))`.
- For each visible tile whose character is not `'.'`: set `ctx.fillStyle = TILE_COLORS[ch] || '#ffffff'`,
  then `ctx.fillRect(tx * TILE - cam.x, ty * TILE - cam.y, TILE, TILE)`.
- Make no other `fillRect` calls, and don't call `clearScreen` here.

## Check
`npm test` passes.

## Done
Tick step 13 in STATUS.md and commit: `Step 13: Draw the level`.
