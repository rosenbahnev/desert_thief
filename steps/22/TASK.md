# Step 22: Variable jump height

**Goal:** Tapping jump gives a small hop, and holding it gives a full jump.

**Edit:** `public/src/player.js`
**Read:** `public/src/constants.js`

## Instructions
At the **end** of `handleJump` (after the jump check) add:
```js
if (!isHeld(input, 'jump') && p.vy < -JUMP_CUT) {
  p.vy = -JUMP_CUT;
}
```
Import `JUMP_CUT` from `./constants.js` (`isHeld` is already imported).

## Check
`npm test` passes.

## Done
Tick step 22 in STATUS.md and commit: `Step 22: Variable jump height`.
