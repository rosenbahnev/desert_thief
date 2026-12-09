import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { validateLevel } from '../public/src/validate.js';

const base = () => {
  const r = Array.from({ length: 12 }, () => '.'.repeat(20));
  r[11] = '#'.repeat(20);
  return r;
};
const put = (rows, tx, ty, ch) => {
  rows[ty] = rows[ty].slice(0, tx) + ch + rows[ty].slice(tx + 1);
  return rows;
};
const good = () => put(put(base(), 1, 10, 'P'), 15, 10, 'B');

test('a good level has no errors', () => assert.deepEqual(validateLevel(good()), []));

test('errors', () => {
  assert.ok(validateLevel(put(base(), 15, 10, 'B')).includes('need exactly one P'));
  assert.ok(validateLevel(put(good(), 16, 10, 'B')).includes('need exactly one B'));
  const u = good();
  u[0] += '.';
  assert.ok(validateLevel(u).includes('uneven rows'));
  assert.ok(validateLevel(put(good(), 5, 5, 'x')).some(e => e.startsWith('unknown char')));
  assert.ok(validateLevel(put(put(base(), 1, 5, 'P'), 15, 10, 'B')).includes('P must stand on ground'));
  assert.ok(validateLevel(good().slice(1)).includes('level must be at least 12 rows'));
});
