# Step 32: Draw the world

**Goal:** Draw everything in the world, and switch `main.js` to use the world.

**Edit:** `public/src/render.js`, `public/src/main.js`
**Read:** `public/src/world.js`

## Instructions
1. Add to `public/src/render.js` (keep everything else):
   ```js
   export const PICKUP_COLORS = { apple: '#e53935', gem: '#00e5ff', heart: '#ff80ab', checkpoint: '#ffd700' };
   export const ENEMY_COLORS = { guard: '#c62828', thrower: '#8e24aa', boss: '#311b92' };

   export function drawRect(ctx, e, cam, color) {
     ctx.fillStyle = color;
     ctx.fillRect(Math.round(e.x - cam.x), Math.round(e.y - cam.y), e.w, e.h);
   }

   export function drawWorld(ctx, world) {
     const cam = world.camera;
     clearScreen(ctx);
     drawLevel(ctx, world.level, cam);
     for (const pk of world.pickups) drawRect(ctx, pk, cam, PICKUP_COLORS[pk.type] || '#ffffff');
     for (const e of world.enemies) drawRect(ctx, e, cam, ENEMY_COLORS[e.type] || '#ffffff');
     for (const pr of world.projectiles) drawRect(ctx, pr, cam, '#ffffff');
     drawPlayer(ctx, world.player, cam);
   }
   ```
2. Replace `public/src/main.js` with:
   ```js
   import { startLoop } from './loop.js';
   import { createInput, attachInput, endFrame } from './input.js';
   import { createWorld, updateWorld } from './world.js';
   import { drawWorld } from './render.js';
   import { TEST_LEVEL } from './levels/test-level.js';

   const ctx = document.getElementById('game').getContext('2d');
   const input = createInput();
   attachInput(input, window);
   const world = createWorld(TEST_LEVEL);

   startLoop(
     (dt) => { updateWorld(world, input, dt); endFrame(input); },
     () => drawWorld(ctx, world),
   );
   ```

## Check
`npm test` passes.

## Manual check
The game plays as before. Press C to throw apples: they arc and break on walls.

## Done
Tick step 32 in STATUS.md and commit: `Step 32: Draw the world`.
