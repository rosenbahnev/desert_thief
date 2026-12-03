import { TILE, GRAVITY, MAX_FALL } from './constants.js';
import { isSolid, isOneWay } from './level.js';

export function applyGravity(body, dt) {
  body.vy = Math.min(body.vy + GRAVITY * dt, MAX_FALL);
}

export function moveX(b, level, dt) {
  b.x += b.vx * dt;
  const top = Math.floor(b.y / TILE);
  const bottom = Math.floor((b.y + b.h - 0.01) / TILE);
  if (b.vx > 0) {
    const tx = Math.floor((b.x + b.w - 0.01) / TILE);
    for (let ty = top; ty <= bottom; ty++) {
      if (isSolid(level, tx, ty)) { b.x = tx * TILE - b.w; b.vx = 0; return; }
    }
  } else if (b.vx < 0) {
    const tx = Math.floor(b.x / TILE);
    for (let ty = top; ty <= bottom; ty++) {
      if (isSolid(level, tx, ty)) { b.x = (tx + 1) * TILE; b.vx = 0; return; }
    }
  }
}

export function moveY(b, level, dt) {
  const prevBottom = b.y + b.h;
  b.y += b.vy * dt;
  b.onGround = false;
  const left = Math.floor(b.x / TILE);
  const right = Math.floor((b.x + b.w - 0.01) / TILE);
  if (b.vy > 0) {
    const ty = Math.floor((b.y + b.h) / TILE);
    for (let tx = left; tx <= right; tx++) {
      if (isSolid(level, tx, ty) || (isOneWay(level, tx, ty) && prevBottom <= ty * TILE)) {
        b.y = ty * TILE - b.h; b.vy = 0; b.onGround = true; return;
      }
    }
  } else if (b.vy < 0) {
    const ty = Math.floor(b.y / TILE);
    for (let tx = left; tx <= right; tx++) {
      if (isSolid(level, tx, ty)) { b.y = (ty + 1) * TILE; b.vy = 0; return; }
    }
  }
}
