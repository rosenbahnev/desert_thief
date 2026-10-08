# Step 34: Guards spawn and chase

**Goal:** Guards appear from `G` in the level. They chase the player when the player is near,
and wait at ledges instead of falling off.

**Edit:** `public/src/guard.js`, `public/src/world.js`
**Read:** `public/src/constants.js`

## Instructions
1. In `public/src/guard.js`, replace `updateGuard` with this (import `GUARD_CHASE_SPEED` and
   `GUARD_SIGHT` too):
   ```js
   export function updateGuard(g, world, dt) {
     const level = world.level;
     const p = world.player;
     const dx = (p.x + p.w / 2) - (g.x + g.w / 2);
     const dy = Math.abs((p.y + p.h) - (g.y + g.h));
     g.chasing = Math.abs(dx) < GUARD_SIGHT && dy < 64;
     if (g.chasing) g.facing = dx >= 0 ? 1 : -1;
     g.state = g.chasing ? 'chase' : 'walk';
     const speed = g.chasing ? GUARD_CHASE_SPEED : GUARD_SPEED;
     g.vx = (g.chasing && !hasFloorAhead(g, level)) ? 0 : g.facing * speed;
     applyGravity(g, dt);
     moveX(g, level, dt);
     moveY(g, level, dt);
     if (!g.chasing && g.onGround && (g.vx === 0 || !hasFloorAhead(g, level))) g.facing = -g.facing;
   }
   ```
2. In `public/src/world.js`:
   - `import { createGuard, updateGuard } from './guard.js';`
   - Below the imports add: `const ENEMY_UPDATERS = { guard: updateGuard };`
   - In `spawnEntity` add this case:
     ```js
     case 'guard': {
       const pos = spawnPos(spawn.tx, spawn.ty, 24, 40);
       world.enemies.push(createGuard(pos.x, pos.y));
       break;
     }
     ```
   - In `updateWorld`, at the `(step 34)` comment:
     ```js
     for (const e of world.enemies) ENEMY_UPDATERS[e.type](e, world, dt);
     ```

## Check
`npm test` passes.

## Manual check
The red guard in the test level walks back and forth and runs at you when you come close.
(It can't hurt you yet.)

## Done
Tick step 34 in STATUS.md and commit: `Step 34: Guards spawn and chase`.
