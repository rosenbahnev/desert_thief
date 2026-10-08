# Step 64: Touch controls (optional)

**Goal:** On-screen buttons so the game can be played on a phone. Skip this step if you don't need it.

**Edit:** `public/index.html`, `public/style.css`, `public/src/touch.js`, `public/src/main.js`

## Instructions
1. Create `public/src/touch.js`:
   ```js
   import { keyDown, keyUp } from './input.js';

   // Every element with a data-code attribute acts like that keyboard key.
   export function bindTouch(root, input) {
     for (const btn of root.querySelectorAll('[data-code]')) {
       const code = btn.dataset.code;
       const down = (e) => { e.preventDefault(); keyDown(input, code); };
       const up = (e) => { e.preventDefault(); keyUp(input, code); };
       btn.addEventListener('pointerdown', down);
       btn.addEventListener('pointerup', up);
       btn.addEventListener('pointercancel', up);
       btn.addEventListener('pointerleave', up);
     }
   }
   ```
2. In `public/index.html`, after the canvas (before the script), add:
   ```html
   <div id="touch">
     <div class="pad">
       <button data-code="ArrowLeft">&#9664;</button>
       <button data-code="ArrowUp">&#9650;</button>
       <button data-code="ArrowRight">&#9654;</button>
     </div>
     <div class="pad">
       <button data-code="Enter">START</button>
       <button data-code="Escape">II</button>
       <button data-code="KeyC">APPLE</button>
       <button data-code="KeyX">SWORD</button>
       <button data-code="KeyZ">JUMP</button>
     </div>
   </div>
   ```
3. Add to `public/style.css`:
   ```css
   #touch { position: fixed; left: 0; right: 0; bottom: 8px; display: flex;
            justify-content: space-between; padding: 0 8px; pointer-events: none; }
   #touch .pad { display: flex; gap: 8px; }
   #touch button { pointer-events: auto; touch-action: none; user-select: none;
                   min-width: 56px; height: 56px; border-radius: 12px; border: 2px solid #fff8;
                   background: #0006; color: #fff; font: bold 12px monospace; }
   @media (hover: hover) and (pointer: fine) { #touch { display: none; } }
   ```
4. In `public/src/main.js`: `import { bindTouch } from './touch.js';` and after
   `attachInput(input, window);` add `bindTouch(document, input);`.

## Check
`npm test` passes.

## Manual check
Open the Netlify URL on a phone (or use the browser dev tools' device mode): the buttons
appear and work. On a desktop with a mouse, they are hidden.

## Done
Tick step 64 in STATUS.md and commit: `Step 64: Touch controls`.
