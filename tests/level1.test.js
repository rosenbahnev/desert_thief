import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { LEVEL1 } from '../public/src/levels/level1.js';
import { validateLevel } from '../public/src/validate.js';
import { createWorld } from '../public/src/world.js';

test('level 1 is valid', () => {
  assert.deepEqual(validateLevel(LEVEL1), []);
  assert.equal(LEVEL1.length, 14);
  assert.equal(LEVEL1[0].length, 170);
});

test('level 1 loads into a world', () => {
  const w = createWorld(LEVEL1);
  assert.ok(w.enemies.some(e => e.type === 'boss'));
  assert.ok(w.enemies.filter(e => e.type === 'guard').length >= 7);
});
