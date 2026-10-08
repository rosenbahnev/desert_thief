# Step 27: Draw the player and make it playable

**Goal:** The first playable version. Run, jump and climb in the test level.

**Edit:** `public/src/render.js`, `public/src/main.js`
**Read:** `public/src/player.js`, `public/src/camera.js`, `public/src/level.js`, `public/src/constants.js`

## Instructions
1. Add to `public/src/render.js` (keep everything else):
   ```js
   export function drawPlayer(ctx, p, cam) {
     const x = Math.round(p.x - cam.x);
     const y = Math.round(p.y - cam.y);
     ctx.fillStyle = '#4fc3f7';
     ctx.fillRect(x, y, p.w, p.h);
     ctx.fillStyle = '#000000';
     ctx.fillRect(p.facing > 0 ? x + p.w - 7 : x + 3, y + 8, 4, 4); // eye shows facing
   }
   ```
2. Replace `public/src/main.js` with:
   ```js
   import { TILE, PLAYER_W, PLAYER_H } from './constants.js';
   import { parseLevel } from './level.js';
   import { clearScreen, drawLevel, drawPlayer } from './render.js';
   import { createCamera, updateCamera } from './camera.js';
   import { startLoop } from './loop.js';
   import { createInput, attachInput, endFrame } from './input.js';
   import { createPlayer, updatePlayer } from './player.js';
   import { TEST_LEVEL } from './levels/test-level.js';

   const ctx = document.getElementById('game').getContext('2d');
   const level = parseLevel(TEST_LEVEL);
   const spawn = level.spawns.find((s) => s.type === 'player');
   const player = createPlayer(spawn.tx * TILE + (TILE - PLAYER_W) / 2, (spawn.ty + 1) * TILE - PLAYER_H);
   const cam = createCamera();
   const input = createInput();
   attachInput(input, window);

   startLoop(
     (dt) => {
       updatePlayer(player, input, level, dt);
       updateCamera(cam, player, level.width * TILE, level.height * TILE);
       endFrame(input);
     },
     () => {
       clearScreen(ctx);
       drawLevel(ctx, level, cam);
       drawPlayer(ctx, player, cam);
     },
   );
   ```

## Check
`npm test` passes.

## Manual check
`npm run serve` and open http://localhost:8080. Check that you can:
run left and right with the arrows; jump with Z or Space (a tap gives a small hop, holding a high
jump); land on the floating platform and the yellow awning; jump up through the awning from below;
climb the rope with Up and jump off it. Falling into the pit loses you for now; reload the page.

## Done
Tick step 27 in STATUS.md and commit: `Step 27: Playable player`.
