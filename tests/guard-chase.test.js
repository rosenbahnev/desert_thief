import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { createGuard, updateGuard } from '../public/src/guard.js';
import { createWorld } from '../public/src/world.js';

const ROWS = ['............', '............', '............', '...######...', '............', '............'];
const mk = (player) => ({ level: parseLevel(ROWS), player, projectiles: [] });

test('chases a nearby player', () => {
  const g = createGuard(128, 56);
  updateGuard(g, mk({ x: 228, y: 56, w: 20, h: 40 }), DT);
  assert.equal(g.facing, 1);
  assert.equal(g.vx, 110);
});

test('patrols slowly when the player is far', () => {
  const g = createGuard(128, 56);
  updateGuard(g, mk({ x: 9999, y: 9999, w: 20, h: 40 }), DT);
  assert.equal(Math.abs(g.vx), 60);
});

test('waits at the edge instead of falling', () => {
  const g = createGuard(264, 56);
  g.facing = 1;
  const w = mk({ x: 400, y: 56, w: 20, h: 40 });
  frames(30, () => updateGuard(g, w, DT));
  assert.equal(g.x, 264);
  assert.equal(g.y, 56);
  assert.equal(g.facing, 1);
});

test('world spawns guards', () => {
  const w = createWorld(['..........', '.P.G......', '##########']);
  assert.equal(w.enemies.length, 1);
  assert.equal(w.enemies[0].type, 'guard');
  assert.equal(w.enemies[0].x, 100);
  assert.equal(w.enemies[0].y, 24);
});
