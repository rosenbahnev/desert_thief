import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { applyGravity } from '../public/src/physics.js';
import { MAX_FALL } from '../public/src/constants.js';

test('gravity accelerates and caps', () => {
  const b = { vy: 0 };
  applyGravity(b, DT);
  assert.ok(near(b.vy, 30));
  frames(100, () => applyGravity(b, DT));
  assert.equal(b.vy, MAX_FALL);
});
