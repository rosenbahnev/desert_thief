import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { clearScreen, drawPlayer, drawWorld } from '../public/src/render.js';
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
