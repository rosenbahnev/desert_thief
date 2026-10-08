import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer, handleJump } from '../public/src/player.js';
import { createInput, keyDown, endFrame } from '../public/src/input.js';
import { JUMP_SPEED } from '../public/src/constants.js';

test('coyote time: jump shortly after leaving a ledge', () => {
  const p = createPlayer(0, 0), inp = createInput();
  p.coyote = 0.05;
  keyDown(inp, 'Space');
  handleJump(p, inp, DT);
  assert.equal(p.vy, -JUMP_SPEED);
});

test('jump buffer: press just before landing', () => {
  const p = createPlayer(0, 0), inp = createInput();
  keyDown(inp, 'Space');
  handleJump(p, inp, DT);
  endFrame(inp);
  assert.equal(p.vy, 0);
  p.onGround = true;
  handleJump(p, inp, DT);
  assert.equal(p.vy, -JUMP_SPEED);
});

test('buffer expires', () => {
  const p = createPlayer(0, 0), inp = createInput();
  keyDown(inp, 'Space');
  handleJump(p, inp, DT);
  endFrame(inp);
  frames(10, () => { handleJump(p, inp, DT); endFrame(inp); });
  p.onGround = true;
  handleJump(p, inp, DT);
  assert.equal(p.vy, 0);
});
