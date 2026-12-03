import { PLAYER_W, PLAYER_H, MAX_HEALTH, START_APPLES } from './constants.js';

export function createPlayer(x, y) {
  return {
    type: 'player', x, y, w: PLAYER_W, h: PLAYER_H, vx: 0, vy: 0,
    onGround: false, facing: 1, state: 'idle', health: MAX_HEALTH, apples: START_APPLES,
    coyote: 0, jumpBuffer: 0, climbing: false, attackTimer: 0, attackId: 0,
    throwCooldown: 0, invuln: 0, alive: true,
  };
}
