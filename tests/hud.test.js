import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { createWorld } from '../public/src/world.js';
import { drawHud } from '../public/src/hud.js';

const texts = ctx => ctx.calls.filter(c => c.name === 'fillText').map(c => c.args[0]);
const hearts = ctx => ctx.calls.filter(c => c.name === 'fillRect' && c.args[2] === 12 && c.args[3] === 12).length;

test('HUD shows stats', () => {
  const w = createWorld(['....', '.P..', '####']), ctx = createFakeCtx();
  drawHud(ctx, w);
  for (const t of ['Apples: 10', 'Gems: 0', 'Score: 0', 'Lives: 3']) assert.ok(texts(ctx).includes(t), t);
  assert.equal(hearts(ctx), 5);
  const ctx2 = createFakeCtx();
  w.player.health = 2;
  drawHud(ctx2, w);
  assert.equal(hearts(ctx2), 2);
});
