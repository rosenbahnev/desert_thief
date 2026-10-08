# Step 15: Create the player

**Goal:** A function that builds the player object.

**Edit:** `public/src/player.js`
**Read:** `public/src/constants.js`

## Instructions
Create `public/src/player.js`. Import the constants you need from `./constants.js`.
```js
export function createPlayer(x, y) {
  return {
    type: 'player', x, y, w: PLAYER_W, h: PLAYER_H, vx: 0, vy: 0,
    onGround: false, facing: 1, state: 'idle', health: MAX_HEALTH, apples: START_APPLES,
    coyote: 0, jumpBuffer: 0, climbing: false, attackTimer: 0, attackId: 0,
    throwCooldown: 0, invuln: 0, alive: true,
  };
}
```
Field meanings: `facing` is 1 (right) or -1 (left). `invuln` is the remaining invulnerability time
after being hurt. `attackId` counts sword swings.

## Check
`npm test` passes.

## Done
Tick step 15 in STATUS.md and commit: `Step 15: Create the player`.
