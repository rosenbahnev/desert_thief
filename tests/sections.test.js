import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { checkSection, count, maxPitWidth } from './helpers/levelcheck.js';
import { SECTION1 } from '../public/src/levels/section1.js';
import { SECTION2 } from '../public/src/levels/section2.js';
import { SECTION3 } from '../public/src/levels/section3.js';
import { SECTION4 } from '../public/src/levels/section4.js';

test('section 1: street', () => {
  checkSection(assert, SECTION1, 40);
  assert.equal(count(SECTION1, 'P'), 1);
  assert.equal(count(SECTION1, 'B'), 0);
  assert.ok(count(SECTION1, 'G') >= 2);
  assert.ok(count(SECTION1, 'g') >= 6);
  assert.ok(count(SECTION1, 'a') >= 3);
  assert.ok(maxPitWidth(SECTION1) >= 1, 'has a pit');
});

test('section 2: market', () => {
  checkSection(assert, SECTION2, 50);
  assert.equal(count(SECTION2, 'P'), 0);
  assert.equal(count(SECTION2, 'B'), 0);
  assert.ok(count(SECTION2, '=') >= 4);
  assert.ok(count(SECTION2, 'R') >= 4);
  assert.ok(count(SECTION2, 'G') >= 3);
  assert.equal(count(SECTION2, 'C'), 1);
  assert.ok(count(SECTION2, 'g') >= 6);
  assert.equal(count(SECTION2, 'h'), 1);
});

test('section 3: rooftops', () => {
  checkSection(assert, SECTION3, 50);
  assert.equal(count(SECTION3, 'P'), 0);
  assert.equal(count(SECTION3, 'B'), 0);
  assert.ok(count(SECTION3, 'T') >= 3);
  assert.ok(count(SECTION3, '^') >= 2);
  assert.ok(count(SECTION3, 'G') >= 2);
  assert.ok(count(SECTION3, 'g') >= 8);
  assert.ok(count(SECTION3, 'a') >= 3);
  assert.equal(count(SECTION3, 'C'), 1);
  assert.ok(SECTION3[11].indexOf('C') >= 40, 'checkpoint near the right end');
});

test('section 4: boss arena', () => {
  checkSection(assert, SECTION4, 30);
  assert.equal(count(SECTION4, 'P'), 0);
  assert.equal(count(SECTION4, 'B'), 1);
  assert.equal(count(SECTION4, 'h'), 1);
  assert.equal(maxPitWidth(SECTION4), 0);
  assert.ok(SECTION4.every(r => r.endsWith('#')), 'right wall');
});
