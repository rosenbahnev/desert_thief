import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { applyGravity, moveY } from '../public/src/physics.js';

test('falls and lands on the floor', () => {
  const lvl = parseLevel(['......', '......', '......', '######']);
  const b = { x: 40, y: 0, w: 20, h: 40, vx: 0, vy: 0, onGround: false };
  frames(120, () => { applyGravity(b, DT); moveY(b, lvl, DT); });
  assert.equal(b.y, 56);
  assert.equal(b.onGround, true);
  assert.equal(b.vy, 0);
});

test('hits the ceiling', () => {
  const lvl = parseLevel(['######', '......', '......', '######']);
  const b = { x: 40, y: 40, w: 20, h: 40, vx: 0, vy: -600, onGround: false };
  moveY(b, lvl, DT);
  assert.equal(b.y, 32);
  assert.equal(b.vy, 0);
});
