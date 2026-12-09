import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld } from '../public/src/world.js';
import { updateThrower } from '../public/src/thrower.js';

const ROWS = ['..........', '....T.....', '..........', '.P........', '##########'];

test('throws a pot every 2 seconds when the player is near', () => {
  const w = createWorld(ROWS), t = w.enemies[0];
  assert.equal(t.type, 'thrower');
  updateThrower(t, w, DT);
  assert.equal(w.projectiles.length, 1);
  assert.equal(w.projectiles[0].owner, 'enemy');
  assert.equal(w.projectiles[0].kind, 'pot');
  assert.ok(w.projectiles[0].vx < 0);
  frames(60, () => updateThrower(t, w, DT));
  assert.equal(w.projectiles.length, 1);
  frames(70, () => updateThrower(t, w, DT));
  assert.equal(w.projectiles.length, 2);
});

test('does nothing when the player is far', () => {
  const w = createWorld(ROWS), t = w.enemies[0];
  w.player.x = 1000;
  frames(10, () => updateThrower(t, w, DT));
  assert.equal(w.projectiles.length, 0);
});
