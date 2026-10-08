import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { clearScreen } from '../public/src/render.js';

test('clearScreen fills the whole view', () => {
  const ctx = createFakeCtx();
  clearScreen(ctx);
  const fill = ctx.calls.find(c => c.name === 'fillRect');
  assert.deepEqual(fill.args, [0, 0, 640, 360]);
});
