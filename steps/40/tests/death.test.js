import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld, checkDeath } from '../public/src/world.js';
import { MAX_HEALTH, RESPAWN_INVULN } from '../public/src/constants.js';

const ROWS = ['..........', '.P........', '##########'];

test('falling out costs a life and respawns', () => {
  const w = createWorld(ROWS);
  w.checkpoint = { x: 200, y: 24 };
  w.player.apples = 3;
  w.player.y = 9999;
  checkDeath(w);
  assert.equal(w.lives, 2);
  assert.equal(w.player.x, 200);
  assert.equal(w.player.y, 24);
  assert.equal(w.player.health, MAX_HEALTH);
  assert.equal(w.player.invuln, RESPAWN_INVULN);
  assert.equal(w.player.apples, 3);
});

test('last life means game over', () => {
  const w = createWorld(ROWS);
  w.lives = 1;
  w.player.health = 0;
  checkDeath(w);
  assert.equal(w.lives, 0);
  assert.equal(w.gameOver, true);
});
