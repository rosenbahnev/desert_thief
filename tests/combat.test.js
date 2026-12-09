import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld } from '../public/src/world.js';
import { resolveCombat } from '../public/src/combat.js';
import { createProjectile } from '../public/src/projectiles.js';

const ROWS = ['..........', '..........', '.P.G......', '##########'];

test('one swing = one hit', () => {
  const w = createWorld(ROWS), p = w.player, g = w.enemies[0];
  Object.assign(p, { x: 70, facing: 1, attackTimer: 0.2, attackId: 1 });
  resolveCombat(w);
  assert.equal(g.health, 1);
  resolveCombat(w);
  assert.equal(g.health, 1);
  p.attackId = 2;
  resolveCombat(w);
  assert.equal(g.alive, false);
  assert.equal(w.score, 100);
});

test('apples hit enemies, enemy pots do not', () => {
  const w = createWorld(ROWS), g = w.enemies[0];
  const pot = createProjectile({ x: 105, y: 70, vx: 0, vy: 0, owner: 'enemy', kind: 'pot', gravity: false });
  const apple = createProjectile({ x: 105, y: 70, vx: 0, vy: 0, owner: 'player', kind: 'apple', gravity: false });
  w.projectiles.push(pot);
  resolveCombat(w);
  assert.equal(g.health, 2);
  w.projectiles.push(apple);
  resolveCombat(w);
  assert.equal(g.health, 1);
  assert.equal(apple.alive, false);
});
