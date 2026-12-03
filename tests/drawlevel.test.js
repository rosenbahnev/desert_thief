import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { parseLevel } from '../public/src/level.js';
import { drawLevel } from '../public/src/render.js';

const lvl = parseLevel(['.'.repeat(100), '.'.repeat(100), '#'.repeat(100)]);
const rects = ctx => ctx.calls.filter(c => c.name === 'fillRect');

test('draws only visible tiles', () => {
  const ctx = createFakeCtx();
  drawLevel(ctx, lvl, { x: 0, y: 0 });
  assert.equal(rects(ctx).length, 20);
});

test('camera offset', () => {
  const ctx = createFakeCtx();
  drawLevel(ctx, lvl, { x: 16, y: 0 });
  const r = rects(ctx);
  assert.equal(r.length, 21);
  assert.deepEqual(r[0].args, [-16, 64, 32, 32]);
});
