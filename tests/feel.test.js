import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames } from './helpers/util.js';
import { createFeel, playFx, updateFeel, shakenCamera, squashScale, recoilOffset, TRAUMA_DECAY } from '../public/src/feel.js';
import { createGame, updateGame } from '../public/src/game.js';
import { createWorld, updateWorld } from '../public/src/world.js';
import { createPickup } from '../public/src/pickups.js';
import { createInput, keyDown, keyUp, endFrame } from '../public/src/input.js';

const ROWS = [...Array(12).fill('.'.repeat(40)), '.P' + '.'.repeat(38), '#'.repeat(40)];
const GUARD_ROWS = [...Array(12).fill('.'.repeat(40)), '.P.G' + '.'.repeat(36), '#'.repeat(40)];
const fakeStorage = () => ({ data: {}, getItem(k) { return this.data[k] ?? null; }, setItem(k, v) { this.data[k] = String(v); } });
const level = { width: 100, height: 40 };
const cam = { x: 500, y: 300 };

function step(g, inp, ...codes) {
  for (const c of codes) keyDown(inp, c);
  updateGame(g, inp, DT);
  endFrame(inp);
  for (const c of codes) keyUp(inp, c);
}

function play(rows, options = {}) {
  const g = createGame({ levelRows: rows, storage: null, ...options }), inp = createInput();
  step(g, inp, 'Enter');
  frames(5, () => step(g, inp));
  return { g, inp };
}

test('effects return to rest and overlapping hit-stops do not add up', () => {
  const feel = createFeel(), e = {};
  const hit = { type: 'swordHit', target: e, killed: false, dir: 1, x: 0, y: 0 };
  playFx(feel, hit);
  assert.equal(recoilOffset(feel, e), 3);
  frames(2, () => updateFeel(feel, DT));
  playFx(feel, hit);
  assert.ok(feel.stop <= 0.04);
  playFx(feel, { type: 'hurt' });
  playFx(feel, { type: 'land', x: 0, y: 0, speed: 900 });
  assert.ok(squashScale(feel).sy < 1);
  assert.ok(feel.trauma <= 1);
  frames(Math.ceil(60 / TRAUMA_DECAY) + 1, () => updateFeel(feel, DT));
  assert.equal(feel.trauma, 0);
  assert.equal(feel.stop, 0);
  assert.equal(feel.recoil, null);
  assert.equal(feel.sparks.length, 0);
  assert.deepEqual(squashScale(feel), { sx: 1, sy: 1 });
  assert.equal(shakenCamera(cam, feel, level, false), cam);
});

test('shake is small, leaves the real camera alone, and reduced shake removes it', () => {
  const feel = createFeel();
  playFx(feel, { type: 'hurt' });
  let moved = false;
  frames(20, () => {
    const c = shakenCamera(cam, feel, level, false);
    assert.ok(Math.abs(c.x - 500) <= 3 && Math.abs(c.y - 300) <= 3);
    if (c.x !== 500 || c.y !== 300) moved = true;
    assert.equal(shakenCamera(cam, feel, level, true), cam);
    updateFeel(feel, DT);
  });
  assert.ok(moved);
  assert.deepEqual(cam, { x: 500, y: 300 });
});

test('the world reports landings, gems, sword hits and damage', () => {
  const inp = createInput();
  const w = createWorld(ROWS);
  updateWorld(w, inp, DT);
  assert.equal(w.fx.length, 0, 'standing still is not a landing');
  keyDown(inp, 'Space');
  frames(60, () => { updateWorld(w, inp, DT); endFrame(inp); });
  assert.deepEqual(w.fx.map((f) => f.type), ['land']);
  w.pickups.push(createPickup('gem', w.player.x, w.player.y));
  updateWorld(w, inp, DT);
  assert.equal(w.fx.at(-1).type, 'gem');
  const w2 = createWorld(GUARD_ROWS);
  Object.assign(w2.player, { x: 70, facing: 1, attackTimer: 0.2, attackId: 1, invuln: 0 });
  updateWorld(w2, createInput(), DT);
  assert.equal(w2.fx[0].type, 'swordHit');
  assert.equal(w2.fx[0].killed, false);
  w2.player.x = w2.enemies[0].x;
  updateWorld(w2, createInput(), DT);
  assert.ok(w2.fx.some((f) => f.type === 'hurt'));
});

test('a jump pressed during hit-stop happens when it ends', () => {
  const { g, inp } = play(ROWS);
  playFx(g.feel, { type: 'hurt' });
  const t = g.world.time;
  step(g, inp, 'Space');
  assert.equal(g.world.time, t, 'the world is frozen');
  assert.equal(g.world.player.onGround, true);
  let steps = 1;
  while (g.world.time === t && steps < 20) { step(g, inp); steps++; }
  assert.ok(steps <= 5, 'the freeze is short');
  assert.ok(g.world.player.vy < 0, 'the buffered jump fired');
});

test('V toggles reduced shake and it is remembered', () => {
  const storage = fakeStorage(), inp = createInput();
  const make = (prefersReducedMotion) => createGame({ levelRows: ROWS, storage, prefersReducedMotion });
  assert.equal(make(false).reducedShake, false);
  assert.equal(make(true).reducedShake, true);
  const g = make(true);
  step(g, inp, 'KeyV');
  assert.equal(g.reducedShake, false);
  assert.equal(make(true).reducedShake, false, 'the choice beats the system setting');
});

test('restarting clears effects', () => {
  const { g, inp } = play(ROWS);
  playFx(g.feel, { type: 'hurt' });
  g.scene = 'gameover';
  step(g, inp, 'Enter');
  step(g, inp, 'Enter');
  assert.equal(g.scene, 'playing');
  assert.equal(g.feel.trauma, 0);
  assert.equal(g.feel.stop, 0);
});
