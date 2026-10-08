import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer, updatePlayerState } from '../public/src/player.js';

test('states', () => {
  const p = createPlayer(0, 0);
  const s = (fields) => { Object.assign(p, fields); updatePlayerState(p); return p.state; };
  assert.equal(s({ onGround: true, vx: 0 }), 'idle');
  assert.equal(s({ vx: 100 }), 'run');
  assert.equal(s({ onGround: false, vy: -100 }), 'jump');
  assert.equal(s({ vy: 100 }), 'fall');
  assert.equal(s({ attackTimer: 0.2 }), 'attack');
  assert.equal(s({ climbing: true }), 'climb');
});
