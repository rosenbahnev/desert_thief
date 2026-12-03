import { TILE, VIEW_W, VIEW_H } from './constants.js';

export const TILE_COLORS = { '#': '#8b5a2b', '=': '#d9a441', 'R': '#c2b280', '^': '#ff4500' };

export function clearScreen(ctx) {
  ctx.fillStyle = '#1b1035';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}

export function drawLevel(ctx, level, cam) {
  const tx0 = Math.max(0, Math.floor(cam.x / TILE));
  const tx1 = Math.min(level.width - 1, Math.floor((cam.x + VIEW_W - 1) / TILE));
  const ty0 = Math.max(0, Math.floor(cam.y / TILE));
  const ty1 = Math.min(level.height - 1, Math.floor((cam.y + VIEW_H - 1) / TILE));
  for (let ty = ty0; ty <= ty1; ty++) {
    for (let tx = tx0; tx <= tx1; tx++) {
      const ch = level.tiles[ty][tx];
      if (ch === '.') continue;
      ctx.fillStyle = TILE_COLORS[ch] || '#ffffff';
      ctx.fillRect(tx * TILE - cam.x, ty * TILE - cam.y, TILE, TILE);
    }
  }
}

export function drawPlayer(ctx, p, cam) {
  const x = Math.round(p.x - cam.x);
  const y = Math.round(p.y - cam.y);
  ctx.fillStyle = '#4fc3f7';
  ctx.fillRect(x, y, p.w, p.h);
  ctx.fillStyle = '#000000';
  ctx.fillRect(p.facing > 0 ? x + p.w - 7 : x + 3, y + 8, 4, 4); // eye shows facing
}
