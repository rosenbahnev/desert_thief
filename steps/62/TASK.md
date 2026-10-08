# Step 62: Scale the canvas to the window

**Goal:** Make the game as big as the window allows, with sharp pixels.

**Edit:** `public/src/screen.js`, `public/src/main.js`

## Instructions
1. Create `public/src/screen.js`:
   ```js
   import { VIEW_W, VIEW_H } from './constants.js';

   // Whole-number scale when the window is big enough (sharp pixels), otherwise shrink to fit.
   export function computeScale(winW, winH) {
     const s = Math.min(winW / VIEW_W, winH / VIEW_H);
     return s >= 1 ? Math.floor(s) : s;
   }
   ```
2. In `public/src/main.js`, add `import { computeScale } from './screen.js';` and, after
   `const ctx = ...`, add:
   ```js
   function resize() {
     const s = computeScale(window.innerWidth, window.innerHeight);
     canvas.style.width = `${640 * s}px`;
     canvas.style.height = `${360 * s}px`;
   }
   window.addEventListener('resize', resize);
   resize();
   ```
   The canvas keeps its internal size of 640×360; only the CSS size changes.

## Check
`npm test` passes.

## Manual check
Resize the browser window: the game grows and shrinks and stays sharp.

## Done
Tick step 62 in STATUS.md and commit: `Step 62: Scaling`.
