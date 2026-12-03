import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createCamera, updateCamera } from '../public/src/camera.js';

test('centers on target', () => {
  const c = createCamera();
  updateCamera(c, { x: 1000, y: 200, w: 20, h: 40 }, 3200, 448);
  assert.equal(c.x, 690);
  assert.equal(c.y, 40);
});

test('clamps to level edges', () => {
  const c = createCamera();
  updateCamera(c, { x: 0, y: 0, w: 20, h: 40 }, 3200, 448);
  assert.equal(c.x, 0);
  assert.equal(c.y, 0);
  updateCamera(c, { x: 3190, y: 440, w: 20, h: 40 }, 3200, 448);
  assert.equal(c.x, 2560);
  assert.equal(c.y, 88);
});

test('level smaller than view', () => {
  const c = createCamera();
  updateCamera(c, { x: 100, y: 100, w: 20, h: 40 }, 320, 200);
  assert.equal(c.x, 0);
  assert.equal(c.y, 0);
});

test('minX (boss arena lock)', () => {
  const c = createCamera();
  updateCamera(c, { x: 100, y: 0, w: 20, h: 40 }, 3200, 448, 500);
  assert.equal(c.x, 500);
});
