# Step 19: Floor and ceiling collision (moveY)

**Goal:** Move a body vertically, land on floors, bump into ceilings and set `onGround`.

**Edit:** `public/src/physics.js`
**Read:** `public/src/level.js`, `public/src/constants.js`

## Instructions
Add to `public/src/physics.js` (keep everything else):
```js
export function moveY(b, level, dt) {
  b.y += b.vy * dt;
  b.onGround = false;
  const left = Math.floor(b.x / TILE);
  const right = Math.floor((b.x + b.w - 0.01) / TILE);
  if (b.vy > 0) {
    const ty = Math.floor((b.y + b.h) / TILE);
    for (let tx = left; tx <= right; tx++) {
      if (isSolid(level, tx, ty)) { b.y = ty * TILE - b.h; b.vy = 0; b.onGround = true; return; }
    }
  } else if (b.vy < 0) {
    const ty = Math.floor(b.y / TILE);
    for (let tx = left; tx <= right; tx++) {
      if (isSolid(level, tx, ty)) { b.y = (ty + 1) * TILE; b.vy = 0; return; }
    }
  }
}
```
Note: when moving down, **touching** the floor counts (there is no `- 0.01`). That keeps `onGround`
true every frame while standing, because gravity pushes the body down a little each frame and it
gets snapped back.

## Check
`npm test` passes.

## Done
Tick step 19 in STATUS.md and commit: `Step 19: moveY`.
