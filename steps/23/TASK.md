# Step 23: Coyote time and jump buffer

**Goal:** Forgiving jumps. You can still jump a moment after running off a ledge (coyote time),
and pressing jump just before landing still counts (jump buffer).

**Edit:** `public/src/player.js`
**Read:** `public/src/constants.js`

## Instructions
Replace the whole `handleJump` function with:
```js
export function handleJump(p, input, dt) {
  if (wasPressed(input, 'jump')) p.jumpBuffer = JUMP_BUFFER;
  else p.jumpBuffer -= dt;

  if (p.onGround) p.coyote = COYOTE_TIME;
  else p.coyote -= dt;

  if (p.jumpBuffer > 0 && p.coyote > 0) {
    p.vy = -JUMP_SPEED;
    p.onGround = false;
    p.jumpBuffer = 0;
    p.coyote = 0;
  }

  if (!isHeld(input, 'jump') && p.vy < -JUMP_CUT) {
    p.vy = -JUMP_CUT;
  }
}
```
Import `JUMP_BUFFER` and `COYOTE_TIME` from `./constants.js`.

## Check
`npm test` passes (including the old jump tests).

## Done
Tick step 23 in STATUS.md and commit: `Step 23: Coyote time and jump buffer`.
