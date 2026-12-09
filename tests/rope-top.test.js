import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { createPlayer, updatePlayer } from '../public/src/player.js';
import { createInput, keyDown, keyUp, endFrame } from '../public/src/input.js';

// Rope (column 2) hangs just left of a ledge (columns 3-5, row 1).
const lvl = parseLevel(['......', '...###', '..R...', '..R...', '..R...', '######']);

test('player hangs still at the top of a rope and can jump onto the ledge', () => {
  const p = createPlayer(70, 120), inp = createInput();
  const step = () => { updatePlayer(p, inp, lvl, DT); endFrame(inp); };
  keyDown(inp, 'ArrowUp');
  frames(90, step);
  const y = p.y;
  frames(20, () => { step(); assert.equal(p.climbing, true); assert.equal(p.y, y); });
  keyDown(inp, 'ArrowRight');
  keyDown(inp, 'Space');
  frames(60, step);
  assert.equal(p.onGround, true);
  assert.equal(p.y + p.h, 32);
  keyUp(inp, 'Space');
});
