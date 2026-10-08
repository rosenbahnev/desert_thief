# Step 20: Basic jump

**Goal:** Jump when the jump key is pressed while standing on the ground.

**Edit:** `public/src/player.js`
**Read:** `public/src/constants.js`, `public/src/input.js`

## Instructions
Add to `public/src/player.js` (keep everything else):
```js
export function handleJump(p, input, dt) {
  if (p.onGround && wasPressed(input, 'jump')) {
    p.vy = -JUMP_SPEED;
    p.onGround = false;
  }
}
```
Import `wasPressed` from `./input.js` and `JUMP_SPEED` from `./constants.js`.
Negative `vy` means moving up.

## Check
`npm test` passes.

## Done
Tick step 20 in STATUS.md and commit: `Step 20: Basic jump`.
