import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createWorld, updateWorld } from '../public/src/world.js';
import { createPickup } from '../public/src/pickups.js';
import { createInput, keyDown, endFrame } from '../public/src/input.js';

const ROWS = ['..........', '..........', '.P........', '##########'];

test('events are emitted', () => {
  const w = createWorld(ROWS), inp = createInput();
  frames(5, () => { updateWorld(w, inp, DT); endFrame(inp); });
  keyDown(inp, 'Space');
  keyDown(inp, 'KeyC');
  updateWorld(w, inp, DT);
  endFrame(inp);
  assert.ok(w.events.includes('jump'));
  assert.ok(w.events.includes('throw'));
  w.pickups.push(createPickup('gem', w.player.x, w.player.y));
  updateWorld(w, inp, DT);
  assert.ok(w.events.includes('pickup'));
  w.player.invuln = 0;
  w.player.health = 5;
  w.projectiles.push({ x: w.player.x, y: w.player.y, w: 8, h: 8, vx: 0, vy: 0, owner: 'enemy', kind: 'pot', gravity: false, age: 0, alive: true });
  updateWorld(w, inp, DT);
  assert.ok(w.events.includes('hurt'));
});
