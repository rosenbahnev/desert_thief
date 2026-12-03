import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';

test('test runner works', () => {
  let count = 0;
  frames(3, () => count++);
  assert.equal(count, 3);
  assert.ok(near(DT * 60, 1));
});
