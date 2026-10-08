import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { createPlayer, updatePlayer } from '../public/src/player.js';
import { createInput, keyDown, keyUp, endFrame } from '../public/src/input.js';

const B = '.'.repeat(20);
const lvl = parseLevel([B, B, B, B, B, '#'.repeat(20)]);

function jumpHeight(holdFrames) {
  const p = createPlayer(64, 120), inp = createInput();
  const step = () => { updatePlayer(p, inp, lvl, DT); endFrame(inp); };
  frames(5, step);
  keyDown(inp, 'Space');
  let minY = p.y;
  frames(60, (i) => {
    if (i === holdFrames) keyUp(inp, 'Space');
    step();
    minY = Math.min(minY, p.y);
  });
  return 120 - minY;
}

test('holding jumps higher than tapping', () => {
  assert.ok(jumpHeight(60) > 90);
  assert.ok(jumpHeight(1) < 40);
});
