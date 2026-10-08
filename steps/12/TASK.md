# Step 12: Tile queries

**Goal:** Helper functions that tell what kind of tile is at a position.

**Edit:** `public/src/level.js`
**Read:** `public/src/constants.js`

## Instructions
Add these exports to `public/src/level.js` (keep `SPAWN_CHARS` and `parseLevel`):
- `getTile(level, tx, ty)`:
  - `tx < 0` or `tx >= level.width` → return `'#'` (invisible side walls)
  - `ty < 0` or `ty >= level.height` → return `'.'` (open sky and a bottomless pit)
  - otherwise return `level.tiles[ty][tx]`
  - Check the x rule first.
- `isSolid(level, tx, ty)` → `getTile(...) === '#'`
- `isOneWay(level, tx, ty)` → `getTile(...) === '='`
- `isRope(level, tx, ty)` → `getTile(...) === 'R'`
- `isHazard(level, tx, ty)` → `getTile(...) === '^'`
- `worldToTile(px)` → `Math.floor(px / TILE)` (import `TILE` from `./constants.js`)

## Check
`npm test` passes.

## Done
Tick step 12 in STATUS.md and commit: `Step 12: Tile queries`.
