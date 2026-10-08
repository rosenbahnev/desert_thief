import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { loadHighScore, saveHighScore } from '../public/src/highscore.js';

const fakeStorage = () => ({ data: {}, getItem(k) { return this.data[k] ?? null; }, setItem(k, v) { this.data[k] = String(v); } });

test('save and load', () => {
  const s = fakeStorage();
  assert.equal(loadHighScore(s), 0);
  assert.equal(saveHighScore(s, 500), true);
  assert.equal(loadHighScore(s), 500);
  assert.equal(saveHighScore(s, 100), false);
  assert.equal(loadHighScore(s), 500);
});

test('broken or missing storage never throws', () => {
  const bad = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  assert.equal(loadHighScore(bad), 0);
  assert.equal(saveHighScore(bad, 10), false);
  assert.equal(loadHighScore(null), 0);
});
