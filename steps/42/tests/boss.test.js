import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld } from '../public/src/world.js';
import { updateBoss } from '../public/src/boss.js';

const B = '.'.repeat(40);
const ROWS = [B, B, B, B, '.'.repeat(20) + 'P' + '.'.repeat(9) + 'B' + '.'.repeat(9), '#'.repeat(40)];

test('wake, cast 3 fireballs, become vulnerable, rest', () => {
  const w = createWorld(ROWS), b = w.enemies.find(e => e.type === 'boss');
  const run = (n) => frames(n, () => updateBoss(b, w, DT));
  run(1);
  assert.equal(b.state, 'idle');
  assert.equal(w.bossAwake, true);
  run(95);
  assert.equal(b.state, 'cast');
  run(65);
  assert.equal(b.state, 'vulnerable');
  assert.equal(b.invulnerable, false);
  assert.equal(w.projectiles.filter(p => p.kind === 'fireball').length, 3);
  assert.ok(w.projectiles[0].vx < 0);
  run(125);
  assert.equal(b.state, 'idle');
  assert.equal(b.invulnerable, true);
});

test('sleeps while the player is far', () => {
  const w = createWorld(ROWS), b = w.enemies.find(e => e.type === 'boss');
  w.player.x = 0;
  frames(10, () => updateBoss(b, w, DT));
  assert.equal(b.state, 'sleep');
});
