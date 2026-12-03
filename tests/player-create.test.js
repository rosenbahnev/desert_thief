import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { createPlayer } from '../public/src/player.js';
import * as C from '../public/src/constants.js';

test('createPlayer', () => {
  assert.deepEqual(createPlayer(10, 20), {
    type: 'player', x: 10, y: 20, w: C.PLAYER_W, h: C.PLAYER_H, vx: 0, vy: 0,
    onGround: false, facing: 1, state: 'idle', health: C.MAX_HEALTH, apples: C.START_APPLES,
    coyote: 0, jumpBuffer: 0, climbing: false, attackTimer: 0, attackId: 0,
    throwCooldown: 0, invuln: 0, alive: true,
  });
});
