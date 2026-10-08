import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { TEST_LEVEL } from '../public/src/levels/test-level.js';
import { parseLevel } from '../public/src/level.js';

test('test level shape', () => {
  assert.equal(TEST_LEVEL.length, 12);
  for (const row of TEST_LEVEL) assert.equal(row.length, 60);
  const lvl = parseLevel(TEST_LEVEL);
  assert.equal(lvl.spawns.filter(s => s.type === 'player').length, 1);
});
