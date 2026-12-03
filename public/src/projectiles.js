import { APPLE_SPEED, APPLE_UP, THROW_COOLDOWN, GRAVITY, PROJECTILE_LIFE, TILE } from './constants.js';
import { isSolid } from './level.js';

export function createProjectile({ x, y, vx, vy, owner, kind, gravity, w = 8, h = 8 }) {
  return { x, y, vx, vy, w, h, owner, kind, gravity, age: 0, alive: true };
}

export function throwApple(p, list) {
  if (p.apples <= 0 || p.throwCooldown > 0) return false;
  list.push(createProjectile({
    x: p.x + p.w / 2 - 4, y: p.y + 12, vx: p.facing * APPLE_SPEED, vy: -APPLE_UP,
    owner: 'player', kind: 'apple', gravity: true,
  }));
  p.apples -= 1;
  p.throwCooldown = THROW_COOLDOWN;
  return true;
}

export function updateProjectile(pr, level, dt) {
  if (pr.gravity) pr.vy += GRAVITY * dt;
  pr.x += pr.vx * dt;
  pr.y += pr.vy * dt;
  pr.age += dt;
  const tx = Math.floor((pr.x + pr.w / 2) / TILE);
  const ty = Math.floor((pr.y + pr.h / 2) / TILE);
  if (isSolid(level, tx, ty) || pr.age > PROJECTILE_LIFE) pr.alive = false;
}
