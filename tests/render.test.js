import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { clearScreen, drawPlayer, drawWorld, drawLevel, parallaxX } from '../public/src/render.js';
import { parseLevel } from '../public/src/level.js';
import { createWorld } from '../public/src/world.js';
import { createProjectile } from '../public/src/projectiles.js';

test('clearScreen fills the whole view', () => {
  const ctx = createFakeCtx();
  clearScreen(ctx);
  const fill = ctx.calls.find(c => c.name === 'fillRect');
  assert.deepEqual(fill.args, [0, 0, 640, 360]);
});

test('drawPlayer uses the camera offset', () => {
  const ctx = createFakeCtx();
  drawPlayer(ctx, { x: 100, y: 50, w: 20, h: 40, facing: 1, invuln: 0 }, { x: 30, y: 10 });
  assert.deepEqual(ctx.calls.find(c => c.name === 'fillRect').args, [70, 40, 20, 40]);
});

test('drawWorld draws without errors', () => {
  const w = createWorld(['....', '.P..', '####']);
  w.projectiles.push(createProjectile({ x: 10, y: 10, vx: 0, vy: 0, owner: 'player', kind: 'apple', gravity: false }));
  const ctx = createFakeCtx();
  drawWorld(ctx, w);
  assert.ok(ctx.calls.some(c => c.name === 'fillRect' && c.args[2] === 8 && c.args[3] === 8));
});

test('parallax', () => {
  assert.equal(parallaxX(100, 0.5, 640), -50);
  assert.equal(parallaxX(1500, 0.5, 640), -110);
});

test('drawLevel uses the tileset when given', () => {
  const lvl = parseLevel(['.'.repeat(100), '.'.repeat(100), '#'.repeat(100)]);
  const ctx = createFakeCtx();
  drawLevel(ctx, lvl, { x: 0, y: 0 }, {});
  assert.equal(ctx.calls.filter(c => c.name === 'drawImage').length, 20);
  assert.equal(ctx.calls.filter(c => c.name === 'fillRect').length, 0);
});

test('apples use the apple image when loaded', () => {
  const w = createWorld(['....', '.Pa.', '####']);
  w.projectiles.push(createProjectile({ x: 10, y: 10, vx: 100, vy: 0, owner: 'player', kind: 'apple', gravity: false }));
  w.projectiles[0].age = 0.1;
  const apple = { width: 60, height: 60 };
  const ctx = createFakeCtx();
  drawWorld(ctx, w, { apple });
  const uses = ctx.calls.filter(c => c.name === 'drawImage' && c.args[0] === apple);
  assert.equal(uses.length, 2);
  assert.ok(ctx.calls.some(c => c.name === 'rotate'));
});
