import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { clamp, approach, sign, aabbOverlap } from '../public/src/math.js';

test('clamp', () => {
  assert.equal(clamp(5, 0, 3), 3);
  assert.equal(clamp(-1, 0, 3), 0);
  assert.equal(clamp(2, 0, 3), 2);
});

test('approach', () => {
  assert.equal(approach(0, 10, 3), 3);
  assert.equal(approach(9, 10, 3), 10);
  assert.equal(approach(0, -10, 3), -3);
  assert.equal(approach(-9, -10, 3), -10);
  assert.equal(approach(5, 5, 3), 5);
});

test('sign', () => {
  assert.equal(sign(-3), -1);
  assert.equal(sign(4), 1);
  assert.equal(sign(0), 0);
});

test('aabbOverlap', () => {
  const a = { x: 0, y: 0, w: 10, h: 10 };
  assert.equal(aabbOverlap(a, { x: 5, y: 5, w: 10, h: 10 }), true);
  assert.equal(aabbOverlap(a, { x: 10, y: 0, w: 5, h: 5 }), false);
  assert.equal(aabbOverlap(a, { x: 0, y: 20, w: 5, h: 5 }), false);
});
