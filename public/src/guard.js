import { TILE, GUARD_SPEED, GUARD_CHASE_SPEED, GUARD_SIGHT, GUARD_HEALTH, KILL_POINTS } from './constants.js';
import { isSolid, isOneWay } from './level.js';
import { applyGravity, moveX, moveY } from './physics.js';

export function createGuard(x, y) {
  return {
    type: 'guard', x, y, w: 24, h: 40, vx: 0, vy: 0, onGround: false, facing: -1,
    health: GUARD_HEALTH, alive: true, points: KILL_POINTS, lastHitAttackId: 0, state: 'walk',
  };
}

// Is there ground (solid or one-way) just in front of the guard's feet?
export function hasFloorAhead(g, level) {
  const aheadX = g.facing > 0 ? g.x + g.w : g.x - 1;
  const tx = Math.floor(aheadX / TILE);
  const ty = Math.floor((g.y + g.h) / TILE);
  return isSolid(level, tx, ty) || isOneWay(level, tx, ty);
}

export function updateGuard(g, world, dt) {
  const level = world.level;
  const p = world.player;
  const dx = (p.x + p.w / 2) - (g.x + g.w / 2);
  const dy = Math.abs((p.y + p.h) - (g.y + g.h));
  g.chasing = Math.abs(dx) < GUARD_SIGHT && dy < 64;
  if (g.chasing) g.facing = dx >= 0 ? 1 : -1;
  g.state = g.chasing ? 'chase' : 'walk';
  const speed = g.chasing ? GUARD_CHASE_SPEED : GUARD_SPEED;
  g.vx = (g.chasing && !hasFloorAhead(g, level)) ? 0 : g.facing * speed;
  applyGravity(g, dt);
  moveX(g, level, dt);
  moveY(g, level, dt);
  if (!g.chasing && g.onGround && (g.vx === 0 || !hasFloorAhead(g, level))) g.facing = -g.facing;
}
