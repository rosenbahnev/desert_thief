import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';

test('parses size, tiles and spawns', () => {
  const lvl = parseLevel(['.....', '.P.G.', '#####']);
  assert.equal(lvl.width, 5);
  assert.equal(lvl.height, 3);
  assert.equal(lvl.tiles[1][1], '.');
  assert.equal(lvl.tiles[2][0], '#');
  assert.deepEqual(lvl.spawns, [{ type: 'player', tx: 1, ty: 1 }, { type: 'guard', tx: 3, ty: 1 }]);
});

test('throws on uneven rows', () => assert.throws(() => parseLevel(['...', '..'])));

test('all spawn chars', () => {
  const lvl = parseLevel(['PGTaghCB']);
  assert.deepEqual(lvl.spawns.map(s => s.type), ['player', 'guard', 'thrower', 'apple', 'gem', 'heart', 'checkpoint', 'boss']);
  assert.equal(lvl.tiles[0].join(''), '........');
});
