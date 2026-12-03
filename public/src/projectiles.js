import { APPLE_SPEED, APPLE_UP, THROW_COOLDOWN } from './constants.js';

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
