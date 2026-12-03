import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { clearScreen, drawPlayer } from '../public/src/render.js';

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
