# Step 39: Pickups and checkpoints

**Goal:** Apples, gems, hearts and checkpoints that the player collects by touching them.

**Edit:** `public/src/pickups.js`, `public/src/world.js`
**Read:** `public/src/constants.js`, `public/src/math.js`

## Instructions
1. Create `public/src/pickups.js`:
   ```js
   import { MAX_APPLES, APPLE_PICKUP, GEM_POINTS, MAX_HEALTH, PLAYER_W, PLAYER_H } from './constants.js';
   import { aabbOverlap } from './math.js';

   export function createPickup(type, x, y) {
     return { type, x, y, w: 16, h: type === 'checkpoint' ? 32 : 16, alive: true, activated: false };
   }

   export function collectPickups(world) {
     const p = world.player;
     for (const pk of world.pickups) {
       if (!pk.alive || !aabbOverlap(pk, p)) continue;
       if (pk.type === 'apple') {
         p.apples = Math.min(MAX_APPLES, p.apples + APPLE_PICKUP);
         pk.alive = false;
       } else if (pk.type === 'gem') {
         world.gems += 1;
         world.score += GEM_POINTS;
         pk.alive = false;
       } else if (pk.type === 'heart') {
         p.health = Math.min(MAX_HEALTH, p.health + 1);
         pk.alive = false;
       } else if (pk.type === 'checkpoint' && !pk.activated) {
         pk.activated = true; // checkpoints stay in the world
         world.checkpoint = { x: pk.x + pk.w / 2 - PLAYER_W / 2, y: pk.y + pk.h - PLAYER_H };
       }
       // (step 61) 'pickup' event
     }
   }
   ```
2. In `public/src/world.js`:
   - `import { createPickup, collectPickups } from './pickups.js';`
   - Add to `spawnEntity`:
     ```js
     case 'apple':
     case 'gem':
     case 'heart':
     case 'checkpoint': {
       const pos = spawnPos(spawn.tx, spawn.ty, 16, spawn.type === 'checkpoint' ? 32 : 16);
       world.pickups.push(createPickup(spawn.type, pos.x, pos.y));
       break;
     }
     ```
   - At the `(step 39)` comment: `collectPickups(world);`
   - Next to the other filters: `world.pickups = world.pickups.filter((e) => e.alive);`

## Check
`npm test` passes.

## Done
Tick step 39 in STATUS.md and commit: `Step 39: Pickups and checkpoints`.
