# Step 11: Parse a level

**Goal:** Turn level text (an array of strings) into a tile grid plus a list of spawn points.

**Edit:** `public/src/level.js`

## Instructions
Create `public/src/level.js`:
1. ```js
   export const SPAWN_CHARS = { P: 'player', G: 'guard', T: 'thrower', a: 'apple', g: 'gem', h: 'heart', C: 'checkpoint', B: 'boss' };
   ```
2. `parseLevel(rows)` returns `{ width, height, tiles, spawns }`:
   - If any row's length differs from `rows[0].length`, `throw new Error('uneven rows')`.
   - `width = rows[0].length`, `height = rows.length`.
   - `tiles` is an array of rows, and each row is an array of single characters: `tiles[ty][tx]`.
   - Go through the rows top to bottom, and each row left to right. When a character is a key of
     `SPAWN_CHARS`, push `{ type: SPAWN_CHARS[ch], tx, ty }` to `spawns` and store `'.'` in `tiles`
     instead. Other characters are stored as they are.

## Check
`npm test` passes.

## Done
Tick step 11 in STATUS.md and commit: `Step 11: Parse a level`.
