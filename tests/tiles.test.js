import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel, getTile, isSolid, isOneWay, isRope, isHazard, worldToTile } from '../public/src/level.js';

const lvl = parseLevel(['..=R', '^..#', '####']);

test('getTile with out-of-bounds rules', () => {
  assert.equal(getTile(lvl, 0, 0), '.');
  assert.equal(getTile(lvl, -1, 0), '#');
  assert.equal(getTile(lvl, 4, 0), '#');
  assert.equal(getTile(lvl, 0, -1), '.');
  assert.equal(getTile(lvl, 0, 3), '.');
});

test('tile types', () => {
  assert.equal(isSolid(lvl, 3, 1), true);
  assert.equal(isSolid(lvl, 2, 0), false);
  assert.equal(isOneWay(lvl, 2, 0), true);
  assert.equal(isRope(lvl, 3, 0), true);
  assert.equal(isHazard(lvl, 0, 1), true);
});

test('worldToTile', () => {
  assert.equal(worldToTile(63), 1);
  assert.equal(worldToTile(64), 2);
  assert.equal(worldToTile(-1), -1);
});
