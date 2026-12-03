import { VIEW_W, VIEW_H } from './constants.js';

export function clearScreen(ctx) {
  ctx.fillStyle = '#1b1035';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}
