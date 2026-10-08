import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld, updateWorld } from '../public/src/world.js';
import { createInput, keyDown, endFrame } from '../public/src/input.js';

const ROWS = ['..........', '..........', '.P........', '##########'];

test('createWorld places the player', () => {
  const w = createWorld(ROWS);
  assert.equal(w.player.x, 38);
  assert.equal(w.player.y, 56);
  assert.deepEqual(w.checkpoint, { x: 38, y: 56 });
  assert.equal(w.lives, 3);
  assert.equal(w.score, 0);
  assert.deepEqual(w.events, []);
});

test('updateWorld runs and throws apples', () => {
  const w = createWorld(ROWS), inp = createInput();
  frames(60, () => { updateWorld(w, inp, DT); endFrame(inp); });
  assert.equal(w.player.y, 56);
  assert.ok(w.camera.x >= 0);
  keyDown(inp, 'KeyC');
  updateWorld(w, inp, DT);
  assert.equal(w.projectiles.length, 1);
});
