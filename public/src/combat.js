import { ATTACK_TIME, SWORD_W, SWORD_H } from './constants.js';
import { wasPressed } from './input.js';

export function updateAttack(p, input, dt) {
  if (p.attackTimer > 0) p.attackTimer -= dt;
  if (wasPressed(input, 'attack') && p.attackTimer <= 0) {
    p.attackTimer = ATTACK_TIME;
    p.attackId += 1;
  }
}

export function getSwordHitbox(p) {
  if (p.attackTimer <= 0) return null;
  return { x: p.facing > 0 ? p.x + p.w : p.x - SWORD_W, y: p.y + 10, w: SWORD_W, h: SWORD_H };
}
