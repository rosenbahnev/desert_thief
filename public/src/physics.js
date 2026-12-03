import { GRAVITY, MAX_FALL } from './constants.js';

export function applyGravity(body, dt) {
  body.vy = Math.min(body.vy + GRAVITY * dt, MAX_FALL);
}
