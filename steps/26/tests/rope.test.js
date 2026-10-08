import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { createPlayer, updatePlayer } from '../public/src/player.js';
import { createInput, keyDown, keyUp, endFrame } from '../public/src/input.js';

const lvl = parseLevel(['..R...', '..R...', '..R...', '..R...', '######']);

test('grab, climb, hang, jump off', () => {
  const p = createPlayer(66, 88), inp = createInput();
  const step = () => { updatePlayer(p, inp, lvl, DT); endFrame(inp); };
  keyDown(inp, 'ArrowUp');
  step();
  assert.equal(p.climbing, true);
  assert.equal(p.x, 70);
  frames(30, step);
  assert.ok(p.y < 60);
  assert.equal(p.climbing, true);
  keyUp(inp, 'ArrowUp');
  const y = p.y;
  frames(10, step);
  assert.ok(near(p.y, y));
  keyDown(inp, 'Space');
  step();
  assert.equal(p.climbing, false);
  assert.ok(p.vy < 0);
});
