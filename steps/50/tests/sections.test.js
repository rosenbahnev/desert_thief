import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { checkSection, count, maxPitWidth } from './helpers/levelcheck.js';
import { SECTION1 } from '../public/src/levels/section1.js';

test('section 1: street', () => {
  checkSection(assert, SECTION1, 40);
  assert.equal(count(SECTION1, 'P'), 1);
  assert.equal(count(SECTION1, 'B'), 0);
  assert.ok(count(SECTION1, 'G') >= 2);
  assert.ok(count(SECTION1, 'g') >= 6);
  assert.ok(count(SECTION1, 'a') >= 3);
  assert.ok(maxPitWidth(SECTION1) >= 1, 'has a pit');
});
