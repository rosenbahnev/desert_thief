# Step 63: Auto-pause when the tab loses focus

**Goal:** Pause automatically when the player switches to another tab or window.

**Edit:** `public/src/game.js`, `public/src/main.js`

## Instructions
1. Add to `public/src/game.js`:
   ```js
   export function onBlur(game) {
     if (game.scene === 'playing') game.scene = 'paused';
   }
   ```
2. In `public/src/main.js`, import `onBlur` as well, and after `const game = ...` add:
   ```js
   window.addEventListener('blur', () => onBlur(game));
   document.addEventListener('visibilitychange', () => { if (document.hidden) onBlur(game); });
   ```

## Check
`npm test` passes.

## Manual check
While playing, switch to another tab and back: the game is paused.

## Done
Tick step 63 in STATUS.md and commit: `Step 63: Auto-pause`.
