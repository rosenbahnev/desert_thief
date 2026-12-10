import { TILE, VIEW_W, VIEW_H } from './constants.js';
import { drawHud } from './hud.js';
import { drawEntity } from './sprites.js';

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

export function drawPlayer(ctx, p, cam, assets = {}, time = 0) {
  if (p.invuln > 0 && Math.floor(p.invuln * 10) % 2 === 1) return; // flashing
  if (assets.player) {
    drawEntity(ctx, assets, p, cam, time);
    return;
  }
  const x = Math.round(p.x - cam.x);
  const y = Math.round(p.y - cam.y);
  ctx.fillStyle = '#4fc3f7';
  ctx.fillRect(x, y, p.w, p.h);
  ctx.fillStyle = '#000000';
  ctx.fillRect(p.facing > 0 ? x + p.w - 7 : x + 3, y + 8, 4, 4); // eye shows facing
}

export const PICKUP_COLORS = { apple: '#e53935', gem: '#00e5ff', heart: '#ff80ab', checkpoint: '#ffd700' };
export const ENEMY_COLORS = { guard: '#c62828', thrower: '#8e24aa', boss: '#311b92' };

export function drawRect(ctx, e, cam, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(e.x - cam.x), Math.round(e.y - cam.y), e.w, e.h);
}

export function drawWorld(ctx, world, assets = {}) {
  const cam = world.camera;
  clearScreen(ctx);
  drawLevel(ctx, world.level, cam);
  for (const pk of world.pickups) drawRect(ctx, pk, cam, PICKUP_COLORS[pk.type] || '#ffffff');
  for (const e of world.enemies) drawEntity(ctx, assets, e, cam, world.time);
  for (const pr of world.projectiles) drawRect(ctx, pr, cam, '#ffffff');
  drawPlayer(ctx, world.player, cam, assets, world.time);
  drawHud(ctx, world);
}
