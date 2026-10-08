import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer } from '../public/src/player.js';
import { updateAttack, getSwordHitbox } from '../public/src/combat.js';
import { createInput, keyDown, keyUp, endFrame } from '../public/src/input.js';
import { ATTACK_TIME } from '../public/src/constants.js';

test('swing creates a hitbox in front, then ends', () => {
  const p = createPlayer(100, 50), inp = createInput();
  keyDown(inp, 'KeyX');
  updateAttack(p, inp, DT);
  endFrame(inp);
  assert.ok(near(p.attackTimer, ATTACK_TIME));
  assert.equal(p.attackId, 1);
  assert.deepEqual(getSwordHitbox(p), { x: 120, y: 60, w: 28, h: 20 });
  p.facing = -1;
  assert.deepEqual(getSwordHitbox(p), { x: 72, y: 60, w: 28, h: 20 });
  keyUp(inp, 'KeyX');
  keyDown(inp, 'KeyX');
  updateAttack(p, inp, DT);
  endFrame(inp);
  assert.equal(p.attackId, 1); // can't restart mid-swing
  frames(20, () => { updateAttack(p, inp, DT); endFrame(inp); });
  assert.equal(getSwordHitbox(p), null);
});
