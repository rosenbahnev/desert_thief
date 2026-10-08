import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createGame, updateGame, onBlur } from '../public/src/game.js';
import { loadHighScore } from '../public/src/highscore.js';
import { createInput, keyDown, keyUp, endFrame } from '../public/src/input.js';

const ROWS = ['..........', '.P........', '##########'];
const fakeStorage = () => ({ data: {}, getItem(k) { return this.data[k] ?? null; }, setItem(k, v) { this.data[k] = String(v); } });

function press(g, inp, code) {
  keyDown(inp, code);
  updateGame(g, inp, DT);
  endFrame(inp);
  keyUp(inp, code);
}

test('full scene flow', () => {
  const storage = fakeStorage(), g = createGame({ levelRows: ROWS, storage }), inp = createInput();
  assert.equal(g.scene, 'title');
  assert.equal(g.world, null);
  press(g, inp, 'Enter');
  assert.equal(g.scene, 'playing');
  assert.ok(g.world);
  press(g, inp, 'Escape');
  assert.equal(g.scene, 'paused');
  const x = g.world.player.x;
  keyDown(inp, 'ArrowRight');
  frames(10, () => { updateGame(g, inp, DT); endFrame(inp); });
  assert.equal(g.world.player.x, x);
  keyUp(inp, 'ArrowRight');
  press(g, inp, 'Escape');
  assert.equal(g.scene, 'playing');
  g.world.score = 500;
  g.world.gameOver = true;
  updateGame(g, inp, DT);
  assert.equal(g.scene, 'gameover');
  assert.equal(g.highScore, 500);
  assert.equal(loadHighScore(storage), 500);
  press(g, inp, 'Enter');
  assert.equal(g.scene, 'title');
});

test('win scene', () => {
  const g = createGame({ levelRows: ROWS, storage: null }), inp = createInput();
  press(g, inp, 'Enter');
  g.world.won = true;
  updateGame(g, inp, DT);
  assert.equal(g.scene, 'win');
});

test('blur pauses only while playing', () => {
  const g = { scene: 'playing' };
  onBlur(g);
  assert.equal(g.scene, 'paused');
  const t = { scene: 'title' };
  onBlur(t);
  assert.equal(t.scene, 'title');
});
