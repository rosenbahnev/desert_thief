# Step 47: Screens and final main.js

**Goal:** Draw each scene, and wire the whole game together in `main.js`.

**Edit:** `public/src/screens.js`, `public/src/main.js`
**Read:** `public/src/render.js`, `public/src/game.js`

## Instructions
1. Create `public/src/screens.js`:
   ```js
   import { VIEW_W, VIEW_H } from './constants.js';
   import { clearScreen, drawWorld } from './render.js';

   function center(ctx, text, y, size) {
     ctx.font = `${size}px monospace`;
     ctx.textAlign = 'center';
     ctx.fillText(text, VIEW_W / 2, y);
   }

   function overlay(ctx) {
     ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
     ctx.fillRect(0, 0, VIEW_W, VIEW_H);
     ctx.fillStyle = '#ffffff';
   }

   export function renderGame(ctx, game, assets = {}) {
     if (game.scene === 'title') {
       clearScreen(ctx);
       ctx.fillStyle = '#ffd700';
       center(ctx, 'DESERT THIEF', 120, 40);
       ctx.fillStyle = '#ffffff';
       center(ctx, 'PRESS ENTER', 200, 24);
       center(ctx, `HIGH SCORE: ${game.highScore}`, 240, 16);
       center(ctx, 'Arrows move - Z jump - X sword - C apple - Esc pause', 320, 12);
     } else {
       drawWorld(ctx, game.world, assets);
       if (game.scene === 'paused') {
         overlay(ctx);
         center(ctx, 'PAUSED', 180, 32);
       } else if (game.scene === 'gameover') {
         overlay(ctx);
         center(ctx, 'GAME OVER', 160, 40);
         center(ctx, `SCORE: ${game.world.score}`, 210, 16);
         center(ctx, 'PRESS ENTER', 250, 16);
       } else if (game.scene === 'win') {
         overlay(ctx);
         center(ctx, 'YOU WIN', 160, 40);
         center(ctx, `SCORE: ${game.world.score}`, 210, 16);
         center(ctx, 'PRESS ENTER', 250, 16);
       }
     }
     ctx.textAlign = 'left';
   }
   ```
2. Replace `public/src/main.js` with:
   ```js
   import { createInput, attachInput, endFrame } from './input.js';
   import { startLoop } from './loop.js';
   import { createGame, updateGame } from './game.js';
   import { renderGame } from './screens.js';
   import { TEST_LEVEL } from './levels/test-level.js';

   const ctx = document.getElementById('game').getContext('2d');
   const input = createInput();
   attachInput(input, window);

   let storage = null;
   try { storage = window.localStorage; } catch { storage = null; }

   const game = createGame({ levelRows: TEST_LEVEL, storage });

   startLoop(
     (dt) => { updateGame(game, input, dt); endFrame(input); },
     () => renderGame(ctx, game),
   );
   ```

## Check
`npm test` passes. The new test also imports every module in `public/src/` except `main.js`, to
make sure none of them touch the browser at load time.

## Manual check
Title → Enter → play → Esc pauses and resumes → die 3 times → GAME OVER → Enter → title.
Play again and beat the boss → YOU WIN. Reload the page: the high score is still shown.
Then `git push` and check the game on your Netlify URL.

## Done
Tick step 47 in STATUS.md and commit: `Step 47: Screens and main`.
