import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld, updateWorld, respawnPlayer } from '../public/src/world.js';
import { updateBoss } from '../public/src/boss.js';
import { drawHud } from '../public/src/hud.js';
import { createInput } from '../public/src/input.js';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { BOSS_HEALTH } from '../public/src/constants.js';

const B = '.'.repeat(40);
const ROWS = [B, B, B, B, '.'.repeat(20) + 'P' + '.'.repeat(9) + 'B' + '.'.repeat(9), '#'.repeat(40)];

test('arena locks the player in', () => {
  const w = createWorld(ROWS), b = w.enemies[0];
  updateBoss(b, w, DT);
  assert.equal(w.arenaLeft, b.x - 500);
  w.player.x = 300;
  updateWorld(w, createInput(), DT);
  assert.equal(w.player.x, w.arenaLeft);
  assert.ok(w.camera.x >= w.arenaLeft);
  const ctx = createFakeCtx();
  drawHud(ctx, w);
  assert.ok(ctx.calls.some(c => c.name === 'fillText' && c.args[0] === 'VIZIER'));
});

test('respawning before the arena resets the fight', () => {
  const w = createWorld(ROWS), b = w.enemies[0];
  updateBoss(b, w, DT);
  b.health = 3;
  w.checkpoint = { x: 100, y: 120 };
  respawnPlayer(w);
  assert.equal(w.arenaLeft, null);
  assert.equal(w.bossAwake, false);
  assert.equal(b.state, 'sleep');
  assert.equal(b.health, BOSS_HEALTH);
});
