import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { createPlayer, updatePlayer } from '../public/src/player.js';
import { createInput, keyDown, keyUp, endFrame } from '../public/src/input.js';

const B = '.'.repeat(30);
const lvl = parseLevel([B, B, B, B, B, '#'.repeat(30)]);

test('run and jump on flat ground', () => {
  const p = createPlayer(64, 120), inp = createInput();
  const step = () => { updatePlayer(p, inp, lvl, DT); endFrame(inp); };
  frames(10, step);
  assert.equal(p.onGround, true);
  assert.equal(p.y, 120);
  keyDown(inp, 'ArrowRight');
  frames(60, step);
  assert.ok(p.x > 150);
  assert.equal(p.y, 120);
  keyUp(inp, 'ArrowRight');
  keyDown(inp, 'Space');
  frames(10, step);
  assert.ok(p.y < 100);
  keyUp(inp, 'Space');
  frames(120, step);
  assert.equal(p.y, 120);
  assert.equal(p.onGround, true);
});
