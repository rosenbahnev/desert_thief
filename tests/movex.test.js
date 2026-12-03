import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { moveX } from '../public/src/physics.js';

const lvl = parseLevel(['......', '.....#', '.....#', '######']);

test('stops at a wall on the right', () => {
  const b = { x: 100, y: 56, w: 20, h: 40, vx: 300, vy: 0 };
  frames(30, () => moveX(b, lvl, DT));
  assert.equal(b.x, 140);
  assert.equal(b.vx, 0);
});

test('stops at the level edge on the left', () => {
  const b = { x: 100, y: 56, w: 20, h: 40, vx: -300, vy: 0 };
  frames(60, () => moveX(b, lvl, DT));
  assert.equal(b.x, 0);
});
