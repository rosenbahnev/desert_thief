# Step 44: Arena lock and boss health bar

**Goal:** When the boss wakes, the player can't walk back left out of the arena, and a boss health
bar appears. Respawning before the arena resets the fight.

**Edit:** `public/src/boss.js`, `public/src/world.js`, `public/src/hud.js`
**Read:** `public/src/constants.js`

## Instructions
1. `public/src/boss.js`: import `ARENA_OFFSET`. At the `(step 44)` comment (inside the wake-up code) add:
   `world.arenaLeft = b.x - ARENA_OFFSET;`
2. `public/src/world.js`, in `updateWorld` at the `(step 44)` comment:
   ```js
   if (world.arenaLeft !== null && p.x < world.arenaLeft) {
     p.x = world.arenaLeft;
     p.vx = 0;
   }
   ```
   The camera already uses `world.arenaLeft` (step 31).
3. `public/src/world.js`, in `respawnPlayer` at the `(step 44)` comment (import `BOSS_HEALTH`):
   ```js
   if (world.arenaLeft !== null && world.checkpoint.x < world.arenaLeft) {
     world.arenaLeft = null;
     world.bossAwake = false;
     const boss = world.enemies.find((e) => e.type === 'boss');
     if (boss) {
       boss.state = 'sleep';
       boss.health = BOSS_HEALTH;
       boss.invulnerable = true;
     }
   }
   ```
4. `public/src/hud.js`, at the `(step 44)` comment (import `BOSS_HEALTH` from `./constants.js`):
   ```js
   const boss = world.enemies.find((e) => e.type === 'boss');
   if (world.bossAwake && boss) {
     ctx.fillStyle = '#ffffff';
     ctx.fillText('VIZIER', 200, 345);
     ctx.fillStyle = '#b71c1c';
     ctx.fillRect(270, 334, (200 * boss.health) / BOSS_HEALTH, 10);
   }
   ```

## Check
`npm test` passes.

## Manual check
Walk right to the boss in the test level. The screen stops scrolling back left, fireballs fly at
you, and the boss turns yellow when it can be hit. Kill it with the sword or apples (the win screen
comes in step 46).

## Done
Tick step 44 in STATUS.md and commit: `Step 44: Arena lock and boss bar`.
