# Step 06: Math helpers

**Goal:** Four small math functions used everywhere.

**Edit:** `public/src/math.js`

## Instructions
Create `public/src/math.js` with these named exports:
- `clamp(v, min, max)` returns v limited to the range [min, max].
- `approach(v, target, delta)` moves `v` toward `target` by at most `delta` (delta is positive) and never goes past `target`.
  Examples: `approach(0, 10, 3)` = 3, `approach(9, 10, 3)` = 10, `approach(0, -10, 3)` = -3.
- `sign(v)` returns -1, 0 or 1.
- `aabbOverlap(a, b)`: `a` and `b` are rectangles `{ x, y, w, h }`. Returns true if they overlap.
  Edges that only touch do **not** count:
  `a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y`

## Check
`npm test` passes.

## Done
Tick step 06 in STATUS.md and commit: `Step 06: Math helpers`.
