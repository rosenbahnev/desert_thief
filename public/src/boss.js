import {
  BOSS_HEALTH, BOSS_POINTS, BOSS_WAKE_RANGE, BOSS_IDLE_TIME, BOSS_SHOTS,
  BOSS_SHOT_INTERVAL, BOSS_VULNERABLE_TIME, FIREBALL_SPEED, ARENA_OFFSET,
} from './constants.js';
import { createProjectile } from './projectiles.js';

export function createBoss(x, y) {
  return {
    type: 'boss', x, y, w: 48, h: 64, facing: -1, health: BOSS_HEALTH, alive: true,
    points: BOSS_POINTS, lastHitAttackId: 0, state: 'sleep', timer: 0, shotsLeft: 0,
    invulnerable: true,
  };
}

export function updateBoss(b, world, dt) {
  const p = world.player;
  const dx = (p.x + p.w / 2) - (b.x + b.w / 2);
  switch (b.state) {
    case 'sleep':
      if (Math.abs(dx) < BOSS_WAKE_RANGE) {
        b.state = 'idle';
        b.timer = BOSS_IDLE_TIME;
        world.bossAwake = true;
        world.events.push('boss');
        // (step 44) arena lock
        world.arenaLeft = b.x - ARENA_OFFSET;
      }
      break;
    case 'idle':
      b.timer -= dt;
      if (b.timer <= 0) {
        b.state = 'cast';
        b.shotsLeft = BOSS_SHOTS;
        b.timer = 0;
      }
      break;
    case 'cast':
      b.timer -= dt;
      if (b.timer <= 0) {
        if (b.shotsLeft > 0) {
          world.projectiles.push(createProjectile({
            x: b.x + b.w / 2 - 6, y: b.y + 20, vx: b.facing * FIREBALL_SPEED, vy: 0,
            w: 12, h: 12, owner: 'enemy', kind: 'fireball', gravity: false,
          }));
          b.shotsLeft -= 1;
          b.timer = BOSS_SHOT_INTERVAL;
        } else {
          b.state = 'vulnerable';
          b.timer = BOSS_VULNERABLE_TIME;
        }
      }
      break;
    case 'vulnerable':
      b.timer -= dt;
      if (b.timer <= 0) {
        b.state = 'idle';
        b.timer = BOSS_IDLE_TIME;
      }
      break;
  }
  b.facing = dx >= 0 ? 1 : -1;
  b.invulnerable = b.state !== 'vulnerable';
}
