import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createInput, keyDown, keyUp, endFrame, isHeld, wasPressed, KEYMAP } from '../public/src/input.js';

test('press, hold, release', () => {
  const inp = createInput();
  keyDown(inp, 'ArrowRight');
  assert.equal(isHeld(inp, 'right'), true);
  assert.equal(wasPressed(inp, 'right'), true);
  endFrame(inp);
  assert.equal(wasPressed(inp, 'right'), false);
  assert.equal(isHeld(inp, 'right'), true);
  keyDown(inp, 'ArrowRight'); // key repeat
  assert.equal(wasPressed(inp, 'right'), false);
  keyUp(inp, 'ArrowRight');
  assert.equal(isHeld(inp, 'right'), false);
});

test('alternate and unknown keys', () => {
  const inp = createInput();
  keyDown(inp, 'KeyA');
  assert.equal(isHeld(inp, 'left'), true);
  keyDown(inp, 'Space');
  assert.equal(wasPressed(inp, 'jump'), true);
  keyDown(inp, 'F13');
  assert.equal(isHeld(inp, 'right'), false);
  assert.equal(isHeld(inp, 'no-such-action'), false);
});

test('keymap has all actions', () => {
  for (const a of ['left', 'right', 'up', 'down', 'jump', 'attack', 'throw', 'pause', 'start', 'mute']) {
    assert.ok(Array.isArray(KEYMAP[a]), a);
  }
});
