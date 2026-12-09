import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { getFrameIndex, frameRect } from '../public/src/animation.js';

test('frames', () => {
  assert.equal(getFrameIndex(4, 10, 0), 0);
  assert.equal(getFrameIndex(4, 10, 0.15), 1);
  assert.equal(getFrameIndex(4, 10, 0.45), 0);
  assert.equal(getFrameIndex(4, 10, 0.9, false), 3);
  assert.deepEqual(frameRect(5, 32, 48, 4), { sx: 32, sy: 48 });
});
