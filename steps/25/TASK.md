# Step 25: One-way platforms (awnings)

**Goal:** `=` tiles can be landed on from above, but you can jump up through them from below.

**Edit:** `public/src/physics.js`
**Read:** `public/src/level.js`

## Instructions
Change `moveY` in `public/src/physics.js`:
1. Add as the **first** line: `const prevBottom = b.y + b.h;` (the bottom edge before moving).
2. In the `b.vy > 0` loop, change the condition to:
   ```js
   if (isSolid(level, tx, ty) || (isOneWay(level, tx, ty) && prevBottom <= ty * TILE)) {
   ```
   (The body lands only if its bottom was above the platform's top before this move.)
3. Leave the `b.vy < 0` branch unchanged: moving up ignores one-way tiles.
4. Import `isOneWay` from `./level.js`.

## Check
`npm test` passes.

## Done
Tick step 25 in STATUS.md and commit: `Step 25: One-way platforms`.
