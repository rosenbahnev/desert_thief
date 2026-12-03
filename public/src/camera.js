import { VIEW_W, VIEW_H } from './constants.js';
import { clamp } from './math.js';

export function createCamera() {
  return { x: 0, y: 0 };
}

export function updateCamera(cam, target, levelW, levelH, minX = 0) {
  cam.x = Math.round(clamp(target.x + target.w / 2 - VIEW_W / 2, minX, Math.max(minX, levelW - VIEW_W)));
  cam.y = Math.round(clamp(target.y + target.h / 2 - VIEW_H / 2, 0, Math.max(0, levelH - VIEW_H)));
}
