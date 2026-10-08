# Step 24: Player state

**Goal:** A text `state` on the player that animations will use later.

**Edit:** `public/src/player.js`

## Instructions
Add to `public/src/player.js`:
```js
export function updatePlayerState(p) {
  if (p.climbing) p.state = 'climb';
  else if (p.attackTimer > 0) p.state = 'attack';
  else if (!p.onGround) p.state = p.vy < 0 ? 'jump' : 'fall';
  else if (Math.abs(p.vx) > 10) p.state = 'run';
  else p.state = 'idle';
}
```
Then add `updatePlayerState(p);` as the **last** line of `updatePlayer`.

## Check
`npm test` passes.

## Done
Tick step 24 in STATUS.md and commit: `Step 24: Player state`.
