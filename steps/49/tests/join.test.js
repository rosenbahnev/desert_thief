import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { joinSections } from '../public/src/level.js';
import { maxPitWidth, count } from './helpers/levelcheck.js';

test('joinSections', () => {
  assert.deepEqual(joinSections(['ab', 'cd'], ['ef', 'gh']), ['abef', 'cdgh']);
  assert.throws(() => joinSections(['a'], ['b', 'c']));
});

test('levelcheck helpers', () => {
  assert.equal(maxPitWidth(['....', '#..#']), 2);
  assert.equal(count(['aGa', 'G..'], 'G'), 2);
});
