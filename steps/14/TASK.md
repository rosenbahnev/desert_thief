# Step 14: Test level on screen

**Goal:** A small test level that uses every tile type, shown in the browser with a camera you
scroll by hand.

**Edit:** `public/src/levels/test-level.js`, `public/src/main.js`
**Read:** `public/src/level.js`, `public/src/render.js`, `public/src/camera.js`, `public/src/loop.js`, `public/src/input.js`, `public/src/constants.js`

## Instructions
1. Create `public/src/levels/test-level.js` with exactly this content. Every row is six 10-character
   blocks, so all rows are 60 wide:
   ```js
   const B = '.'.repeat(60);
   export const TEST_LEVEL = [
     B, B, B,
     '..........' + '..........' + '..........' + '........##' + '###.......' + '..........',
     '..........' + '..........' + '..........' + '.......R..' + '..........' + '..........',
     '..........' + '..........' + '..........' + '.......R..' + '....T.....' + '..........',
     '..........' + '.........=' + '===...g...' + '.......R..' + '..........' + '..........',
     '..........' + '....###...' + '..........' + '.......R..' + '..........' + '..........',
     '..........' + '..........' + '..........' + '.......R..' + '..........' + '..........',
     '.P...a..g.' + '.....h....' + '.G........' + '..C....R..' + '...^^..G..' + '.......B..',
     '##########' + '##########' + '####....##' + '##########' + '##########' + '##########',
     '##########' + '##########' + '####....##' + '##########' + '##########' + '##########',
   ];
   ```
2. Replace `public/src/main.js` with a temporary viewer:
   ```js
   import { TILE, VIEW_W } from './constants.js';
   import { parseLevel } from './level.js';
   import { clearScreen, drawLevel } from './render.js';
   import { createCamera } from './camera.js';
   import { startLoop } from './loop.js';
   import { createInput, attachInput, isHeld, endFrame } from './input.js';
   import { clamp } from './math.js';
   import { TEST_LEVEL } from './levels/test-level.js';

   const ctx = document.getElementById('game').getContext('2d');
   const level = parseLevel(TEST_LEVEL);
   const cam = createCamera();
   const input = createInput();
   attachInput(input, window);

   startLoop(
     (dt) => {
       const dir = (isHeld(input, 'right') ? 1 : 0) - (isHeld(input, 'left') ? 1 : 0);
       cam.x = clamp(cam.x + dir * 300 * dt, 0, level.width * TILE - VIEW_W);
       cam.y = level.height * TILE - 360;
       endFrame(input);
     },
     () => {
       clearScreen(ctx);
       drawLevel(ctx, level, { x: Math.round(cam.x), y: Math.round(cam.y) });
     },
   );
   ```

## Check
`npm test` passes.

## Manual check
`npm run serve` and open http://localhost:8080. You should see brown ground with a pit,
a yellow awning, a rope, red coals and floating platforms. The arrow keys scroll left and right.

## Done
Tick step 14 in STATUS.md and commit: `Step 14: Test level on screen`.
