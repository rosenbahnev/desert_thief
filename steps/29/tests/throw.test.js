import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer } from '../public/src/player.js';
import { throwApple } from '../public/src/projectiles.js';

test('throwing uses apples and has a cooldown', () => {
  const p = createPlayer(100, 100), list = [];
  assert.equal(throwApple(p, list), true);
  assert.equal(list.length, 1);
  assert.equal(p.apples, 9);
  assert.equal(list[0].vx, 420);
  assert.equal(list[0].owner, 'player');
  assert.equal(list[0].kind, 'apple');
  assert.equal(list[0].alive, true);
  assert.equal(throwApple(p, list), false);
  p.throwCooldown = 0;
  p.apples = 0;
  assert.equal(throwApple(p, list), false);
});
