import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { consumeTime, startLoop } from '../public/src/loop.js';

const S = 1 / 60;

test('one frame = one step', () => {
  const r = consumeTime(0, S, S);
  assert.equal(r.steps, 1);
  assert.ok(near(r.acc, 0));
});

test('half frames accumulate', () => {
  const r = consumeTime(0, S / 2, S);
  assert.equal(r.steps, 0);
  assert.ok(near(r.acc, S / 2));
  assert.equal(consumeTime(r.acc, S / 2, S).steps, 1);
});

test('huge dt is limited', () => {
  const r = consumeTime(0, 5, S);
  assert.equal(r.steps, 5);
  assert.equal(r.acc, 0);
});

test('startLoop exists', () => assert.equal(typeof startLoop, 'function'));
