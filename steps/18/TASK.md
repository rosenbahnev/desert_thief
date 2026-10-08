# Step 18: Wall collision (moveX)

**Goal:** Move a body horizontally and stop it at solid tiles.
This is the trickiest code in the game, so use the reference code exactly.

**Edit:** `public/src/physics.js`
**Read:** `public/src/level.js`, `public/src/constants.js`

## Instructions
Add to `public/src/physics.js` (keep `applyGravity`). Import `TILE` from `./constants.js` and
`isSolid` from `./level.js`.
```js
export function moveX(b, level, dt) {
  b.x += b.vx * dt;
  const top = Math.floor(b.y / TILE);
  const bottom = Math.floor((b.y + b.h - 0.01) / TILE);
  if (b.vx > 0) {
    const tx = Math.floor((b.x + b.w - 0.01) / TILE);
    for (let ty = top; ty <= bottom; ty++) {
      if (isSolid(level, tx, ty)) { b.x = tx * TILE - b.w; b.vx = 0; return; }
    }
  } else if (b.vx < 0) {
    const tx = Math.floor(b.x / TILE);
    for (let ty = top; ty <= bottom; ty++) {
      if (isSolid(level, tx, ty)) { b.x = (tx + 1) * TILE; b.vx = 0; return; }
    }
  }
}
```
How it works: after moving, look at the column of tiles at the leading edge. If any tile the body
covers there is solid, push the body back out and stop it. The `- 0.01` means an edge exactly on a
tile border does not count as being inside the next tile.

## Check
`npm test` passes.

## Done
Tick step 18 in STATUS.md and commit: `Step 18: moveX`.
