import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer, handleJump } from '../public/src/player.js';
import { createInput, keyDown } from '../public/src/input.js';
import { JUMP_SPEED } from '../public/src/constants.js';

test('jumps only from the ground', () => {
  const p = createPlayer(0, 0), inp = createInput();
  keyDown(inp, 'Space');
  handleJump(p, inp, DT);
  assert.equal(p.vy, 0);
  p.onGround = true;
  handleJump(p, inp, DT);
  assert.equal(p.vy, -JUMP_SPEED);
  assert.equal(p.onGround, false);
});

test('no jump without a press', () => {
  const p = createPlayer(0, 0), inp = createInput();
  p.onGround = true;
  handleJump(p, inp, DT);
  assert.equal(p.vy, 0);
});
