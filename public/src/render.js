import { TILE, VIEW_W, VIEW_H } from './constants.js';
import { drawHud } from './hud.js';
import { drawEntity } from './sprites.js';
import { frameRect, getFrameIndex } from './animation.js';
import { createFeel, shakenCamera, squashScale, recoilOffset, drawSparks, drawTint } from './feel.js';

const NO_FEEL = createFeel();

export const TILE_COLORS = { '#': '#8b5a2b', '=': '#d9a441', 'R': '#c2b280', '^': '#ff4500' };

export function clearScreen(ctx) {
  ctx.fillStyle = '#1b1035';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}

// Frames in tiles.png (4 per row), built by scripts/build-tiles.py.
export const TILE_INDEX = { '#': 0, '=': 1, 'R': 2, '^': 3 };
export const TILE_VARIANT = { groundFill: 4, awningLeft: 5, awningRight: 6 };

// Animated hot coals in coals.png, built by scripts/build-coals.py: frames side by side, each
// one tile wide and COAL_RISE px taller than a tile (flames rise above the tile).
export const COAL_FRAMES = 8, COAL_FPS = 10, COAL_RISE = 16;

// Picks the frame for a tile from its neighbours: ground below ground has no sand top, and
// an awning row gets rounded ends.
export function tileFrame(level, tx, ty, ch) {
  const at = (x, y) => (level.tiles[y] && level.tiles[y][x]) || '.';
  if (ch === '#' && at(tx, ty - 1) === '#') return TILE_VARIANT.groundFill;
  if (ch === '=') {
    const left = at(tx - 1, ty) === '=';
    const right = at(tx + 1, ty) === '=';
    if (!left && right) return TILE_VARIANT.awningLeft;
    if (left && !right) return TILE_VARIANT.awningRight;
  }
  return TILE_INDEX[ch];
}

export function drawLevel(ctx, level, cam, tileset = null, coals = null, time = 0) {
  const tx0 = Math.max(0, Math.floor(cam.x / TILE));
  const tx1 = Math.min(level.width - 1, Math.floor((cam.x + VIEW_W - 1) / TILE));
  const ty0 = Math.max(0, Math.floor(cam.y / TILE));
  const ty1 = Math.min(level.height - 1, Math.floor((cam.y + VIEW_H - 1) / TILE));
  for (let ty = ty0; ty <= ty1; ty++) {
    for (let tx = tx0; tx <= tx1; tx++) {
      const ch = level.tiles[ty][tx];
      if (ch === '.') continue;
      const px = tx * TILE - cam.x;
      const py = ty * TILE - cam.y;
      if (ch === '^' && coals) {
        // neighbouring tiles start at different frames so they don't flicker in step
        const f = (getFrameIndex(COAL_FRAMES, COAL_FPS, time) + tx * 3) % COAL_FRAMES;
        const h = TILE + COAL_RISE;
        ctx.drawImage(coals, f * TILE, 0, TILE, h, px, py - COAL_RISE, TILE, h);
      } else if (tileset && TILE_INDEX[ch] !== undefined) {
        const { sx, sy } = frameRect(tileFrame(level, tx, ty, ch), TILE, TILE, 4);
        ctx.drawImage(tileset, sx, sy, TILE, TILE, px, py, TILE, TILE);
      } else {
        ctx.fillStyle = TILE_COLORS[ch] || '#ffffff';
        ctx.fillRect(px, py, TILE, TILE);
      }
    }
  }
}

export function parallaxX(camX, factor, width) {
  return -((camX * factor) % width);
}

// The background is scaled to the view height (keeping its shape) and repeated sideways;
// every other copy is mirrored so the copies join without a seam.
export function drawParallax(ctx, img, cam, factor) {
  if (!img) return;
  const w = img.width && img.height ? Math.round(img.width * VIEW_H / img.height) : VIEW_W;
  let copy = Math.floor((cam.x * factor) / w);
  for (let x = parallaxX(cam.x, factor, w); x < VIEW_W; x += w, copy++) {
    if (copy % 2 === 1) {
      ctx.save();
      ctx.scale(-1, 1);
      ctx.drawImage(img, -x - w, 0, w, VIEW_H);
      ctx.restore();
    } else {
      ctx.drawImage(img, x, 0, w, VIEW_H);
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

// Draws an image of the given size centred on an entity's hitbox; spin turns it (radians).
export function drawCentered(ctx, img, e, cam, size, spin = 0) {
  const cx = Math.round(e.x + e.w / 2 - cam.x);
  const cy = Math.round(e.y + e.h / 2 - cam.y);
  if (!spin) {
    ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);
    return;
  }
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(spin);
  ctx.drawImage(img, -size / 2, -size / 2, size, size);
  ctx.restore();
}

export const APPLE_PICKUP_SIZE = 22, APPLE_THROWN_SIZE = 14, APPLE_SPIN = 12;

// Animated pickups in pickups.png, built by scripts/build-pickups.py: one row per animation,
// PICKUP_FRAMES frames of PICKUP_FW x PICKUP_FH. Gems and hearts are centred on their hitbox;
// the checkpoint brazier stands with its feet CHECKPOINT_BASE px down the frame.
export const PICKUP_ROW = { gem: 0, heart: 1, checkpoint: 2, checkpointLit: 3 };
export const PICKUP_FRAMES = 8, PICKUP_FPS = 10, PICKUP_FW = 32, PICKUP_FH = 48, CHECKPOINT_BASE = 40;

export function drawPickup(ctx, pk, cam, assets = {}, time = 0) {
  if (pk.type === 'apple' && assets.apple) {
    drawCentered(ctx, assets.apple, pk, cam, APPLE_PICKUP_SIZE);
    return;
  }
  const isCheckpoint = pk.type === 'checkpoint';
  const row = isCheckpoint && pk.activated ? PICKUP_ROW.checkpointLit : PICKUP_ROW[pk.type];
  if (!assets.pickups || row === undefined) {
    drawRect(ctx, pk, cam, PICKUP_COLORS[pk.type] || '#ffffff');
    return;
  }
  // pickups side by side start at different frames so they don't move in step
  const f = (getFrameIndex(PICKUP_FRAMES, PICKUP_FPS, time) + Math.floor(pk.x / TILE)) % PICKUP_FRAMES;
  const dx = Math.round(pk.x + pk.w / 2 - cam.x) - PICKUP_FW / 2;
  const dy = isCheckpoint
    ? Math.round(pk.y + pk.h - cam.y) - CHECKPOINT_BASE
    : Math.round(pk.y + pk.h / 2 - cam.y) - PICKUP_FH / 2;
  ctx.drawImage(assets.pickups, f * PICKUP_FW, row * PICKUP_FH, PICKUP_FW, PICKUP_FH, dx, dy, PICKUP_FW, PICKUP_FH);
}

export function drawProjectile(ctx, pr, cam, assets = {}) {
  if (pr.kind === 'apple' && assets.apple) {
    drawCentered(ctx, assets.apple, pr, cam, APPLE_THROWN_SIZE, Math.sign(pr.vx || 1) * pr.age * APPLE_SPIN);
  } else {
    drawRect(ctx, pr, cam, '#ffffff');
  }
}

// Scales the player around its feet, so it stays on the ground.
function drawSquashedPlayer(ctx, p, cam, assets, time, feel) {
  const { sx, sy } = squashScale(feel);
  if (sx === 1) {
    drawPlayer(ctx, p, cam, assets, time);
    return;
  }
  const fx = Math.round(p.x + p.w / 2 - cam.x);
  const fy = Math.round(p.y + p.h - cam.y);
  ctx.save();
  ctx.translate(fx, fy);
  ctx.scale(sx, sy);
  ctx.translate(-fx, -fy);
  drawPlayer(ctx, p, cam, assets, time);
  ctx.restore();
}

export function drawWorld(ctx, world, assets = {}, feel = NO_FEEL, reducedShake = false) {
  const cam = shakenCamera(world.camera, feel, world.level, reducedShake);
  clearScreen(ctx);
  drawParallax(ctx, assets.bg, world.camera, 0.3);
  drawLevel(ctx, world.level, cam, assets.tiles || null, assets.coals || null, world.time);
  for (const pk of world.pickups) drawPickup(ctx, pk, cam, assets, world.time);
  for (const e of world.enemies) {
    drawEntity(ctx, assets, e, { x: cam.x - recoilOffset(feel, e), y: cam.y }, world.time);
  }
  for (const pr of world.projectiles) drawProjectile(ctx, pr, cam, assets);
  drawSquashedPlayer(ctx, world.player, cam, assets, world.time, feel);
  drawSparks(ctx, feel, cam);
  drawTint(ctx, feel);
  drawHud(ctx, world);
}
