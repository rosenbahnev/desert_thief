import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { computeScale } from '../public/src/screen.js';

test('integer scaling for crisp pixels', () => {
  assert.equal(computeScale(1920, 1080), 3);
  assert.equal(computeScale(1280, 720), 2);
  assert.equal(computeScale(1300, 1000), 2);
  assert.equal(computeScale(320, 180), 0.5);
});
