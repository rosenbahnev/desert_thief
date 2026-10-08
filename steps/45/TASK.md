# Step 45: High score storage

**Goal:** Save and load the high score. A broken or missing storage must never crash the game.

**Edit:** `public/src/highscore.js`

## Instructions
Create `public/src/highscore.js`:
```js
export const HS_KEY = 'desert-thief.highscore';

// storage is window.localStorage in the browser (or null). It may throw: always use try/catch.
export function loadHighScore(storage) {
  try {
    return parseInt(storage.getItem(HS_KEY), 10) || 0;
  } catch {
    return 0;
  }
}

export function saveHighScore(storage, score) {
  try {
    if (score > loadHighScore(storage)) {
      storage.setItem(HS_KEY, String(score));
      return true;
    }
  } catch {
    // ignore storage errors
  }
  return false;
}
```

## Check
`npm test` passes.

## Done
Tick step 45 in STATUS.md and commit: `Step 45: High score storage`.
