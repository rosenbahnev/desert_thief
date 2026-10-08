import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { drawEntity } from '../public/src/sprites.js';

const e = { type: 'player', x: 100, y: 50, w: 20, h: 40, facing: 1, state: 'run' };

test('falls back to rectangles without images', () => {
  const ctx = createFakeCtx();
  drawEntity(ctx, {}, e, { x: 0, y: 0 }, 0);
  assert.ok(ctx.calls.some(c => c.name === 'fillRect'));
  assert.ok(!ctx.calls.some(c => c.name === 'drawImage'));
});

test('draws a sprite frame when loaded, mirrored when facing left', () => {
  const ctx = createFakeCtx();
  drawEntity(ctx, { player: {} }, { ...e, facing: -1 }, { x: 0, y: 0 }, 0.5);
  const d = ctx.calls.find(c => c.name === 'drawImage');
  assert.equal(d.args.length, 9);
  assert.ok(ctx.calls.some(c => c.name === 'scale' && c.args[0] === -1));
});
