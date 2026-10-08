import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel, overlapsTile } from '../public/src/level.js';
import { createWorld, updateWorld } from '../public/src/world.js';
import { createInput } from '../public/src/input.js';

test('overlapsTile', () => {
  const lvl = parseLevel(['......', '..^...', '######']);
  assert.deepEqual(overlapsTile(lvl, { x: 70, y: 40, w: 10, h: 10 }, '^'), { tx: 2, ty: 1 });
  assert.equal(overlapsTile(lvl, { x: 0, y: 0, w: 10, h: 10 }, '^'), null);
});

test('standing in coals hurts', () => {
  const w = createWorld(['......', '......', '.P^...', '######']);
  w.player.x = 60;
  updateWorld(w, createInput(), DT);
  assert.equal(w.player.health, 4);
});
