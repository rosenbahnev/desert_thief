import { PLAYER_W, PLAYER_H, MAX_HEALTH, START_APPLES, RUN_MAX, RUN_ACCEL, FRICTION, JUMP_SPEED, JUMP_CUT, JUMP_BUFFER, COYOTE_TIME, TILE, CLIMB_SPEED } from './constants.js';
import { approach } from './math.js';
import { isHeld, wasPressed } from './input.js';
import { applyGravity, moveX, moveY } from './physics.js';
import { isRope } from './level.js';
import { updateAttack } from './combat.js';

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

export function updateClimb(p, input, level, dt) {
  const cx = Math.floor((p.x + p.w / 2) / TILE);
  const cy = Math.floor((p.y + p.h / 2) / TILE);
  const onRope = isRope(level, cx, cy);
  if (!p.climbing) {
    if (onRope && isHeld(input, 'up') && p.vy >= 0) p.climbing = true;
    else return;
  }
  if (!onRope) { p.climbing = false; return; }
  if (wasPressed(input, 'jump')) {
    p.climbing = false;
    p.vy = -JUMP_SPEED * 0.8;
    return;
  }
  p.x = cx * TILE + TILE / 2 - p.w / 2;
  p.vx = 0;
  p.vy = ((isHeld(input, 'down') ? 1 : 0) - (isHeld(input, 'up') ? 1 : 0)) * CLIMB_SPEED;
  // Top of the rope: stop there instead of climbing off it (which made the player bob up and down).
  if (p.vy < 0 && !isRope(level, cx, Math.floor((p.y + p.h / 2 + p.vy * dt) / TILE))) {
    p.y = cy * TILE - p.h / 2;
    p.vy = 0;
  }
}

export function updatePlayer(p, input, level, dt) {
  if (p.invuln > 0) p.invuln -= dt;
  if (p.throwCooldown > 0) p.throwCooldown -= dt;
  updateClimb(p, input, level, dt);
  if (!p.climbing) {
    updateHorizontal(p, input, dt);
    handleJump(p, input, dt);
    applyGravity(p, dt);
  }
  moveX(p, level, dt);
  moveY(p, level, dt);
  updateAttack(p, input, dt);
  updatePlayerState(p);
}

export function updatePlayerState(p) {
  if (p.climbing) p.state = 'climb';
  else if (p.attackTimer > 0) p.state = 'attack';
  else if (!p.onGround) p.state = p.vy < 0 ? 'jump' : 'fall';
  else if (Math.abs(p.vx) > 10) p.state = 'run';
  else p.state = 'idle';
}
