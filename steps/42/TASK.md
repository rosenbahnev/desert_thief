# Step 42: Boss state machine

**Goal:** The Vizier. It sleeps until the player comes near, then loops: idle → cast 3 fireballs
→ vulnerable → idle.

**Edit:** `public/src/boss.js`, `public/src/world.js`, `public/src/render.js`
**Read:** `public/src/projectiles.js`, `public/src/constants.js`

## Instructions
1. Create `public/src/boss.js`:
   ```js
   import {
     BOSS_HEALTH, BOSS_POINTS, BOSS_WAKE_RANGE, BOSS_IDLE_TIME, BOSS_SHOTS,
     BOSS_SHOT_INTERVAL, BOSS_VULNERABLE_TIME, FIREBALL_SPEED,
   } from './constants.js';
   import { createProjectile } from './projectiles.js';

   export function createBoss(x, y) {
     return {
       type: 'boss', x, y, w: 48, h: 64, facing: -1, health: BOSS_HEALTH, alive: true,
       points: BOSS_POINTS, lastHitAttackId: 0, state: 'sleep', timer: 0, shotsLeft: 0,
       invulnerable: true,
     };
   }

   export function updateBoss(b, world, dt) {
     const p = world.player;
     const dx = (p.x + p.w / 2) - (b.x + b.w / 2);
     switch (b.state) {
       case 'sleep':
         if (Math.abs(dx) < BOSS_WAKE_RANGE) {
           b.state = 'idle';
           b.timer = BOSS_IDLE_TIME;
           world.bossAwake = true;
           // (step 44) arena lock, (step 61) 'boss' event
         }
         break;
       case 'idle':
         b.timer -= dt;
         if (b.timer <= 0) {
           b.state = 'cast';
           b.shotsLeft = BOSS_SHOTS;
           b.timer = 0;
         }
         break;
       case 'cast':
         b.timer -= dt;
         if (b.timer <= 0) {
           if (b.shotsLeft > 0) {
             world.projectiles.push(createProjectile({
               x: b.x + b.w / 2 - 6, y: b.y + 20, vx: b.facing * FIREBALL_SPEED, vy: 0,
               w: 12, h: 12, owner: 'enemy', kind: 'fireball', gravity: false,
             }));
             b.shotsLeft -= 1;
             b.timer = BOSS_SHOT_INTERVAL;
           } else {
             b.state = 'vulnerable';
             b.timer = BOSS_VULNERABLE_TIME;
           }
         }
         break;
       case 'vulnerable':
         b.timer -= dt;
         if (b.timer <= 0) {
           b.state = 'idle';
           b.timer = BOSS_IDLE_TIME;
         }
         break;
     }
     b.facing = dx >= 0 ? 1 : -1;
     b.invulnerable = b.state !== 'vulnerable';
   }
   ```
2. In `public/src/world.js`: import `createBoss` and `updateBoss`, add `boss: updateBoss` to
   `ENEMY_UPDATERS`, and add to `spawnEntity`:
   ```js
   case 'boss': {
     const pos = spawnPos(spawn.tx, spawn.ty, 48, 64);
     world.enemies.push(createBoss(pos.x, pos.y));
     break;
   }
   ```
3. In `drawWorld` in `public/src/render.js`, draw a vulnerable boss in yellow so the player can
   see when to attack. Change the enemy loop to:
   ```js
   for (const e of world.enemies) {
     const color = e.type === 'boss' && !e.invulnerable ? '#ffeb3b' : ENEMY_COLORS[e.type] || '#ffffff';
     drawRect(ctx, e, cam, color);
   }
   ```

## Check
`npm test` passes.

## Done
Tick step 42 in STATUS.md and commit: `Step 42: Boss state machine`.
