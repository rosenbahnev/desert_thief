# Step 38: Pot thrower

**Goal:** An enemy in a window that throws pots at the player.

**Edit:** `public/src/thrower.js`, `public/src/world.js`
**Read:** `public/src/projectiles.js`, `public/src/constants.js`

## Instructions
1. Create `public/src/thrower.js`:
   ```js
   import { THROWER_RANGE, THROW_INTERVAL, POT_SPEED, THROWER_POINTS } from './constants.js';
   import { createProjectile } from './projectiles.js';

   export function createThrower(x, y) {
     return {
       type: 'thrower', x, y, w: 24, h: 32, facing: -1, health: 1, alive: true,
       points: THROWER_POINTS, lastHitAttackId: 0, cooldown: 0, state: 'idle',
     };
   }

   // The thrower never moves and has no gravity.
   export function updateThrower(t, world, dt) {
     const p = world.player;
     const dx = (p.x + p.w / 2) - (t.x + t.w / 2);
     t.facing = dx >= 0 ? 1 : -1;
     t.cooldown -= dt;
     if (Math.abs(dx) < THROWER_RANGE && p.y >= t.y - 32 && t.cooldown <= 0) {
       world.projectiles.push(createProjectile({
         x: t.x + t.w / 2 - 6, y: t.y + t.h - 12, vx: t.facing * POT_SPEED, vy: 0,
         w: 12, h: 12, owner: 'enemy', kind: 'pot', gravity: true,
       }));
       t.cooldown = THROW_INTERVAL;
       t.state = 'throw';
     } else if (t.cooldown < THROW_INTERVAL - 0.3) {
       t.state = 'idle';
     }
   }
   ```
2. In `public/src/world.js`: import `createThrower` and `updateThrower`, add `thrower: updateThrower`
   to `ENEMY_UPDATERS`, and add the case to `spawnEntity`:
   ```js
   case 'thrower': {
     const pos = spawnPos(spawn.tx, spawn.ty, 24, 32);
     world.enemies.push(createThrower(pos.x, pos.y));
     break;
   }
   ```

## Check
`npm test` passes.

## Manual check
Walk near the purple thrower in the test level: pots fly at you every 2 seconds.

## Done
Tick step 38 in STATUS.md and commit: `Step 38: Pot thrower`.
