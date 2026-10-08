import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import * as C from '../public/src/constants.js';

test('constants', () => {
  assert.equal(C.TILE, 32);
  assert.equal(C.VIEW_W, 640);
  assert.equal(C.VIEW_H, 360);
  assert.ok(near(C.STEP, 1 / 60));
  for (const [k, v] of Object.entries(C)) assert.ok(Number.isFinite(v) && v > 0, k);
});
