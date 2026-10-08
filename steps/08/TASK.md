# Step 08: Keyboard input

**Goal:** Track which keys are held, and which were pressed during this frame.

**Edit:** `public/src/input.js`

## Instructions
Create `public/src/input.js` with these named exports:

1. ```js
   export const KEYMAP = {
     left: ['ArrowLeft', 'KeyA'], right: ['ArrowRight', 'KeyD'],
     up: ['ArrowUp', 'KeyW'], down: ['ArrowDown', 'KeyS'],
     jump: ['KeyZ', 'Space'], attack: ['KeyX'], throw: ['KeyC'],
     pause: ['Escape', 'KeyP'], start: ['Enter'], mute: ['KeyM'],
   };
   ```
2. `createInput()` returns `{ held: new Set(), pressed: new Set() }`. The sets contain key **codes** (like `'ArrowLeft'`).
3. `keyDown(input, code)`: if `code` is NOT already in `held`, add it to `pressed`. Then add it to `held`.
   (Holding a key makes the browser repeat keydown events, and repeats must not count as new presses.)
4. `keyUp(input, code)`: remove `code` from `held`.
5. `endFrame(input)`: clear `pressed`. The game calls this after every update step.
6. `isHeld(input, action)`: true if any code in `KEYMAP[action]` is in `held`. If the action doesn't exist, return false.
7. `wasPressed(input, action)`: the same check, but on `pressed`.
8. `attachInput(input, target)`: `target` is `window` in the browser.
   - `target.addEventListener('keydown', e => { ... })`: if `e.code` is in any KEYMAP list, call
     `e.preventDefault()` (this stops arrows and Space scrolling the page). Then call `keyDown(input, e.code)`.
   - `keyup`: the same, but with `keyUp`.
   - `blur`: `input.held.clear()`.

## Check
`npm test` passes.

## Done
Tick step 08 in STATUS.md and commit: `Step 08: Keyboard input`.
