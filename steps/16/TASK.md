# Step 16: Run left and right

**Goal:** Horizontal movement with acceleration and friction.

**Edit:** `public/src/player.js`
**Read:** `public/src/constants.js`, `public/src/math.js`, `public/src/input.js`

## Instructions
Add to `public/src/player.js` (keep `createPlayer`):
```js
export function updateHorizontal(p, input, dt) {
  const dir = (isHeld(input, 'right') ? 1 : 0) - (isHeld(input, 'left') ? 1 : 0);
  if (dir !== 0) {
    p.vx = approach(p.vx, dir * RUN_MAX, RUN_ACCEL * dt);
    p.facing = dir;
  } else {
    p.vx = approach(p.vx, 0, FRICTION * dt);
  }
}
```
Import `isHeld` from `./input.js`, `approach` from `./math.js`, and `RUN_MAX`, `RUN_ACCEL` and
`FRICTION` from `./constants.js`.

## Check
`npm test` passes.

## Done
Tick step 16 in STATUS.md and commit: `Step 16: Run left and right`.
