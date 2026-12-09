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
