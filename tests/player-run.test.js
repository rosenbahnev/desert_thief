import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer, updateHorizontal } from '../public/src/player.js';
import { createInput, keyDown, keyUp } from '../public/src/input.js';
import { RUN_MAX } from '../public/src/constants.js';

test('accelerates right, then stops', () => {
  const p = createPlayer(0, 0), inp = createInput();
  keyDown(inp, 'ArrowRight');
  updateHorizontal(p, inp, DT);
  assert.ok(near(p.vx, 40));
  frames(60, () => updateHorizontal(p, inp, DT));
  assert.equal(p.vx, RUN_MAX);
  assert.equal(p.facing, 1);
  keyUp(inp, 'ArrowRight');
  frames(10, () => updateHorizontal(p, inp, DT));
  assert.equal(p.vx, 0);
});

test('left sets facing -1', () => {
  const p = createPlayer(0, 0), inp = createInput();
  keyDown(inp, 'ArrowLeft');
  frames(60, () => updateHorizontal(p, inp, DT));
  assert.equal(p.vx, -RUN_MAX);
  assert.equal(p.facing, -1);
});
