import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { createProjectile, updateProjectile } from '../public/src/projectiles.js';

const mk = (gravity) => createProjectile({ x: 200, y: 50, vx: 420, vy: 0, owner: 'player', kind: 'apple', gravity });

test('dies on a wall', () => {
  const lvl = parseLevel(Array(5).fill('.........#'));
  const pr = mk(false);
  frames(30, () => updateProjectile(pr, lvl, DT));
  assert.equal(pr.alive, false);
});

test('lives in open air, then expires', () => {
  const lvl = parseLevel(Array(5).fill('.'.repeat(100)));
  const pr = mk(false);
  frames(30, () => updateProjectile(pr, lvl, DT));
  assert.equal(pr.alive, true);
  frames(170, () => updateProjectile(pr, lvl, DT));
  assert.equal(pr.alive, false);
});

test('gravity bends the path', () => {
  const lvl = parseLevel(Array(5).fill('.'.repeat(100)));
  const pr = mk(true);
  frames(10, () => updateProjectile(pr, lvl, DT));
  assert.ok(pr.vy > 0);
});
