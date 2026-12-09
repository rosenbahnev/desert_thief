import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld } from '../public/src/world.js';
import { damageEnemy, resolveCombat } from '../public/src/combat.js';

const B = '.'.repeat(40);
const ROWS = [B, B, B, B, '.'.repeat(20) + 'P' + '.'.repeat(9) + 'B' + '.'.repeat(9), '#'.repeat(40)];

test('boss only takes damage when vulnerable', () => {
  const w = createWorld(ROWS), b = w.enemies[0];
  assert.equal(damageEnemy(b, 1), false);
  assert.equal(b.health, 8);
  b.invulnerable = false;
  damageEnemy(b, 1);
  assert.equal(b.health, 7);
});

test('killing the boss wins', () => {
  const w = createWorld(ROWS), b = w.enemies[0], p = w.player;
  b.invulnerable = false;
  b.health = 1;
  Object.assign(p, { x: b.x - 30, y: b.y + 24, facing: 1, attackTimer: 0.2, attackId: 1, invuln: 5 });
  resolveCombat(w);
  assert.equal(b.alive, false);
  assert.equal(w.won, true);
  assert.equal(w.score, 5000);
});
