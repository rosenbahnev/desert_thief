# Step 37: Hot coals

**Goal:** Standing in `^` tiles hurts the player.

**Edit:** `public/src/level.js`, `public/src/world.js`
**Read:** `public/src/combat.js`

## Instructions
1. Add to `public/src/level.js`:
   ```js
   // Returns the first tile {tx, ty} covered by rect whose character is ch, or null.
   export function overlapsTile(level, rect, ch) {
     const tx0 = Math.floor(rect.x / TILE), tx1 = Math.floor((rect.x + rect.w - 0.01) / TILE);
     const ty0 = Math.floor(rect.y / TILE), ty1 = Math.floor((rect.y + rect.h - 0.01) / TILE);
     for (let ty = ty0; ty <= ty1; ty++) {
       for (let tx = tx0; tx <= tx1; tx++) {
         if (getTile(level, tx, ty) === ch) return { tx, ty };
       }
     }
     return null;
   }
   ```
2. In `public/src/world.js`, import `overlapsTile` from `./level.js` and `damagePlayer` from
   `./combat.js`. At the `(step 37)` comment add:
   ```js
   const coal = overlapsTile(level, p, '^');
   if (coal) damagePlayer(p, 1, coal.tx * TILE + TILE / 2);
   ```

## Check
`npm test` passes.

## Done
Tick step 37 in STATUS.md and commit: `Step 37: Hot coals`.
