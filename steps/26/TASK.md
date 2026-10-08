# Step 26: Climbing ropes

**Goal:** Grab a rope with Up, climb with Up and Down, and jump off with Jump.

**Edit:** `public/src/player.js`
**Read:** `public/src/level.js`, `public/src/constants.js`

## Instructions
1. Add to `public/src/player.js` (import `isRope` from `./level.js`, and `TILE` and `CLIMB_SPEED` from `./constants.js`):
   ```js
   export function updateClimb(p, input, level, dt) {
     const cx = Math.floor((p.x + p.w / 2) / TILE);
     const cy = Math.floor((p.y + p.h / 2) / TILE);
     const onRope = isRope(level, cx, cy);
     if (!p.climbing) {
       if (onRope && isHeld(input, 'up') && p.vy >= 0) p.climbing = true;
       else return;
     }
     if (!onRope) { p.climbing = false; return; }
     if (wasPressed(input, 'jump')) {
       p.climbing = false;
       p.vy = -JUMP_SPEED * 0.8;
       return;
     }
     p.x = cx * TILE + TILE / 2 - p.w / 2;
     p.vx = 0;
     p.vy = ((isHeld(input, 'down') ? 1 : 0) - (isHeld(input, 'up') ? 1 : 0)) * CLIMB_SPEED;
   }
   ```
2. Replace `updatePlayer` with:
   ```js
   export function updatePlayer(p, input, level, dt) {
     updateClimb(p, input, level, dt);
     if (!p.climbing) {
       updateHorizontal(p, input, dt);
       handleJump(p, input, dt);
       applyGravity(p, dt);
     }
     moveX(p, level, dt);
     moveY(p, level, dt);
     updatePlayerState(p);
   }
   ```

## Check
`npm test` passes.

## Done
Tick step 26 in STATUS.md and commit: `Step 26: Climbing ropes`.
