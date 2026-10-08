import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createSfx, SOUNDS } from '../public/src/sfx.js';

class P { setValueAtTime() {} exponentialRampToValueAtTime() {} linearRampToValueAtTime() {} }
class N {
  constructor() { this.frequency = new P(); this.gain = new P(); }
  connect(n) { return n; }
  start() { FakeAudio.started++; }
  stop() {}
}
class FakeAudio {
  static started = 0;
  currentTime = 0;
  destination = {};
  createOscillator() { return new N(); }
  createGain() { return new N(); }
  resume() { return Promise.resolve(); }
}

test('sfx plays only after unlock and when not muted', () => {
  const s = createSfx(FakeAudio);
  assert.equal(s.play('jump'), false);
  s.unlock();
  assert.equal(s.play('jump'), true);
  assert.equal(FakeAudio.started, 1);
  assert.equal(s.play('nope'), false);
  s.toggleMute();
  assert.equal(s.play('jump'), false);
});

test('sound table is valid', () => {
  for (const n of ['jump', 'swing', 'throw', 'hit', 'pickup', 'hurt', 'boss', 'win']) {
    assert.ok(SOUNDS[n].freq > 0 && SOUNDS[n].dur > 0, n);
  }
});
