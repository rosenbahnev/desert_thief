import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer, updatePlayer } from '../public/src/player.js';
import { damagePlayer, resolveCombat } from '../public/src/combat.js';
import { createWorld } from '../public/src/world.js';
import { createInput } from '../public/src/input.js';
import { drawPlayer } from '../public/src/render.js';
import { createFakeCtx } from './helpers/fakeCtx.js';

test('damage, invulnerability, knockback', () => {
  const p = createPlayer(100, 0);
  assert.equal(damagePlayer(p, 1, 200), true);
  assert.equal(p.health, 4);
  assert.equal(p.invuln, 1);
  assert.equal(p.vx, -220);
  assert.equal(p.vy, -300);
  assert.equal(damagePlayer(p, 1, 200), false);
  assert.equal(p.health, 4);
  p.invuln = 0;
  damagePlayer(p, 1, 0);
  assert.equal(p.vx, 220);
});

test('invuln wears off', () => {
  const w = createWorld(['....', '.P..', '####']), inp = createInput();
  w.player.invuln = 1;
  frames(61, () => updatePlayer(w.player, inp, w.level, DT));
  assert.ok(w.player.invuln <= 0);
});

test('touching a guard hurts', () => {
  const w = createWorld(['..........', '..........', '.P.G......', '##########']);
  w.player.x = 95;
  resolveCombat(w);
  assert.equal(w.player.health, 4);
});

test('player flashes while invulnerable', () => {
  const ctx = createFakeCtx();
  drawPlayer(ctx, { x: 0, y: 0, w: 20, h: 40, facing: 1, invuln: 0.15 }, { x: 0, y: 0 });
  assert.equal(ctx.calls.filter(c => c.name === 'fillRect').length, 0);
});
