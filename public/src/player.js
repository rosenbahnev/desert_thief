import { PLAYER_W, PLAYER_H, MAX_HEALTH, START_APPLES, RUN_MAX, RUN_ACCEL, FRICTION, JUMP_SPEED, JUMP_CUT, JUMP_BUFFER, COYOTE_TIME } from './constants.js';
import { approach } from './math.js';
import { isHeld, wasPressed } from './input.js';
import { applyGravity, moveX, moveY } from './physics.js';

export function createPlayer(x, y) {
  return {
    type: 'player', x, y, w: PLAYER_W, h: PLAYER_H, vx: 0, vy: 0,
    onGround: false, facing: 1, state: 'idle', health: MAX_HEALTH, apples: START_APPLES,
    coyote: 0, jumpBuffer: 0, climbing: false, attackTimer: 0, attackId: 0,
    throwCooldown: 0, invuln: 0, alive: true,
  };
}

export function updateHorizontal(p, input, dt) {
  const dir = (isHeld(input, 'right') ? 1 : 0) - (isHeld(input, 'left') ? 1 : 0);
  if (dir !== 0) {
    p.vx = approach(p.vx, dir * RUN_MAX, RUN_ACCEL * dt);
    p.facing = dir;
  } else {
    p.vx = approach(p.vx, 0, FRICTION * dt);
  }
}

export function handleJump(p, input, dt) {
  if (wasPressed(input, 'jump')) p.jumpBuffer = JUMP_BUFFER;
  else p.jumpBuffer -= dt;

  if (p.onGround) p.coyote = COYOTE_TIME;
  else p.coyote -= dt;

  if (p.jumpBuffer > 0 && p.coyote > 0) {
    p.vy = -JUMP_SPEED;
    p.onGround = false;
    p.jumpBuffer = 0;
    p.coyote = 0;
  }

  if (!isHeld(input, 'jump') && p.vy < -JUMP_CUT) {
    p.vy = -JUMP_CUT;
  }
}

export function updatePlayer(p, input, level, dt) {
  updateHorizontal(p, input, dt);
  handleJump(p, input, dt);
  applyGravity(p, dt);
  moveX(p, level, dt);
  moveY(p, level, dt);
  updatePlayerState(p);
}

export function updatePlayerState(p) {
  if (p.climbing) p.state = 'climb';
  else if (p.attackTimer > 0) p.state = 'attack';
  else if (!p.onGround) p.state = p.vy < 0 ? 'jump' : 'fall';
  else if (Math.abs(p.vx) > 10) p.state = 'run';
  else p.state = 'idle';
}
