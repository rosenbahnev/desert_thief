import { VIEW_W, VIEW_H } from './constants.js';

// Whole-number scale when the window is big enough (sharp pixels), otherwise shrink to fit.
export function computeScale(winW, winH) {
  const s = Math.min(winW / VIEW_W, winH / VIEW_H);
  return s >= 1 ? Math.floor(s) : s;
}
