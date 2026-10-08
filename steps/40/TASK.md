# Step 40: Death, lives, respawn

**Goal:** Losing all health, or falling out of the level, costs a life. The player respawns at the
last checkpoint. With no lives left, the game is over.

**Edit:** `public/src/world.js`
**Read:** `public/src/constants.js`

## Instructions
Add to `public/src/world.js` (import `MAX_HEALTH` and `RESPAWN_INVULN`):
```js
export function respawnPlayer(world) {
  const p = world.player;
  p.x = world.checkpoint.x;
  p.y = world.checkpoint.y;
  p.vx = 0;
  p.vy = 0;
  p.health = MAX_HEALTH;
  p.invuln = RESPAWN_INVULN;
  p.climbing = false;
  // apples are kept
  // (step 44) reset the boss fight
}

export function checkDeath(world) {
  if (world.gameOver) return;
  const p = world.player;
  if (p.health <= 0 || p.y > world.level.height * TILE + 64) {
    world.lives -= 1;
    if (world.lives <= 0) world.gameOver = true;
    else respawnPlayer(world);
  }
}
```
Call `checkDeath(world);` at the `(step 40)` comment in `updateWorld`.

## Check
`npm test` passes.

## Done
Tick step 40 in STATUS.md and commit: `Step 40: Death and respawn`.
