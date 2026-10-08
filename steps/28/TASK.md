# Step 28: Sword swing

**Goal:** Pressing X swings the sword. During the swing there is a hitbox in front of the player.

**Edit:** `public/src/combat.js`, `public/src/player.js`
**Read:** `public/src/constants.js`, `public/src/input.js`

## Instructions
1. Create `public/src/combat.js`:
   ```js
   import { ATTACK_TIME, SWORD_W, SWORD_H } from './constants.js';
   import { wasPressed } from './input.js';

   export function updateAttack(p, input, dt) {
     if (p.attackTimer > 0) p.attackTimer -= dt;
     if (wasPressed(input, 'attack') && p.attackTimer <= 0) {
       p.attackTimer = ATTACK_TIME;
       p.attackId += 1;
     }
   }

   export function getSwordHitbox(p) {
     if (p.attackTimer <= 0) return null;
     return { x: p.facing > 0 ? p.x + p.w : p.x - SWORD_W, y: p.y + 10, w: SWORD_W, h: SWORD_H };
   }
   ```
2. In `public/src/player.js`, import `updateAttack` from `./combat.js`, and in `updatePlayer` call
   `updateAttack(p, input, dt);` right **before** `updatePlayerState(p);`.

## Check
`npm test` passes.

## Done
Tick step 28 in STATUS.md and commit: `Step 28: Sword swing`.
