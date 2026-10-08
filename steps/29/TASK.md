# Step 29: Throwing apples

**Goal:** Create projectiles and throw apples (if the player has any).

**Edit:** `public/src/projectiles.js`, `public/src/player.js`
**Read:** `public/src/constants.js`

## Instructions
1. Create `public/src/projectiles.js`:
   ```js
   import { APPLE_SPEED, APPLE_UP, THROW_COOLDOWN } from './constants.js';

   export function createProjectile({ x, y, vx, vy, owner, kind, gravity, w = 8, h = 8 }) {
     return { x, y, vx, vy, w, h, owner, kind, gravity, age: 0, alive: true };
   }

   export function throwApple(p, list) {
     if (p.apples <= 0 || p.throwCooldown > 0) return false;
     list.push(createProjectile({
       x: p.x + p.w / 2 - 4, y: p.y + 12, vx: p.facing * APPLE_SPEED, vy: -APPLE_UP,
       owner: 'player', kind: 'apple', gravity: true,
     }));
     p.apples -= 1;
     p.throwCooldown = THROW_COOLDOWN;
     return true;
   }
   ```
2. In `public/src/player.js`, add as the **first** line of `updatePlayer`:
   `if (p.throwCooldown > 0) p.throwCooldown -= dt;`

## Check
`npm test` passes.

## Done
Tick step 29 in STATUS.md and commit: `Step 29: Throwing apples`.
