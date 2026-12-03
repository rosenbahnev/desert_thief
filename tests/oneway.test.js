import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { applyGravity, moveY } from '../public/src/physics.js';

const lvl = parseLevel(['......', '......', '..==..', '......', '######']);
const sim = (b, n) => frames(n, () => { applyGravity(b, DT); moveY(b, lvl, DT); });

test('lands on the awning from above', () => {
  const b = { x: 70, y: 0, w: 20, h: 40, vx: 0, vy: 0, onGround: false };
  sim(b, 60);
  assert.equal(b.y, 24);
  assert.equal(b.onGround, true);
});

test('jumps up through it, then lands on it', () => {
  const b = { x: 70, y: 88, w: 20, h: 40, vx: 0, vy: -600, onGround: false };
  sim(b, 10);
  assert.ok(b.y < 50);
  sim(b, 120);
  assert.equal(b.y, 24);
});

test('no snap-up when already inside it', () => {
  const b = { x: 70, y: 50, w: 20, h: 40, vx: 0, vy: 100, onGround: false };
  sim(b, 60);
  assert.equal(b.y, 88);
});
