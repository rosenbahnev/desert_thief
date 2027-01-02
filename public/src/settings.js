export const SHAKE_KEY = 'desert-thief.reduced-shake';

// storage is window.localStorage in the browser (or null). It may throw: always use try/catch.
// Until the player chooses, fallback (the system's reduced-motion setting) is used.
export function loadReducedShake(storage, fallback = false) {
  try {
    const v = storage.getItem(SHAKE_KEY);
    return v === null ? fallback : v === '1';
  } catch {
    return fallback;
  }
}

export function saveReducedShake(storage, on) {
  try {
    storage.setItem(SHAKE_KEY, on ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}
