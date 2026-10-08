import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld } from '../public/src/world.js';
import { createPickup, collectPickups } from '../public/src/pickups.js';

const ROWS = ['..........', '..........', '.P......ag', '##########'];

function grab(type, setup = () => {}) {
  const w = createWorld(ROWS);
  setup(w);
  const pk = createPickup(type, w.player.x, w.player.y);
  w.pickups = [pk];
  collectPickups(w);
  return { w, pk };
}

test('world spawns pickups', () => {
  assert.deepEqual(createWorld(ROWS).pickups.map(p => p.type), ['apple', 'gem']);
});

test('apple, gem, heart', () => {
  let r = grab('apple');
  assert.equal(r.w.player.apples, 15);
  assert.equal(r.pk.alive, false);
  r = grab('apple', w => { w.player.apples = 97; });
  assert.equal(r.w.player.apples, 99);
  r = grab('gem');
  assert.equal(r.w.gems, 1);
  assert.equal(r.w.score, 50);
  r = grab('heart', w => { w.player.health = 3; });
  assert.equal(r.w.player.health, 4);
  r = grab('heart');
  assert.equal(r.w.player.health, 5);
  assert.equal(r.pk.alive, false);
});

test('checkpoint', () => {
  const { w, pk } = grab('checkpoint');
  assert.equal(pk.alive, true);
  assert.equal(pk.activated, true);
  assert.equal(w.checkpoint.x, pk.x - 2);
  assert.equal(w.checkpoint.y, pk.y - 8);
});
