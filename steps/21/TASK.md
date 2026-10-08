# Step 21: updatePlayer

**Goal:** One function that advances the player by one time step.

**Edit:** `public/src/player.js`
**Read:** `public/src/physics.js`

## Instructions
Add to `public/src/player.js` (keep everything else). Import `applyGravity`, `moveX` and `moveY`
from `./physics.js`.
```js
export function updatePlayer(p, input, level, dt) {
  updateHorizontal(p, input, dt);
  handleJump(p, input, dt);
  applyGravity(p, dt);
  moveX(p, level, dt);
  moveY(p, level, dt);
}
```
The test simulates a short play session: stand, run right, jump and land.

## Check
`npm test` passes.

## Done
Tick step 21 in STATUS.md and commit: `Step 21: updatePlayer`.
