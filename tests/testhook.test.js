import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installTestHook } from '../public/src/testhook.js';
import { createGame } from '../public/src/game.js';
import { createWorld } from '../public/src/world.js';
import { LEVEL1 } from '../public/src/levels/level1.js';

test('hook is only installed on localhost with ?test', () => {
  const game = createGame({ levelRows: LEVEL1, storage: null });
  for (const loc of [{ hostname: 'localhost', search: '' }, { hostname: 'example.netlify.app', search: '?test' }]) {
    const target = {};
    assert.equal(installTestHook(target, loc, game), false);
    assert.equal('render_game_to_text' in target, false);
  }
  assert.equal(installTestHook({}, { hostname: 'localhost', search: '?test' }, game), true);
});

test('hook reports score, health and position', () => {
  const game = createGame({ levelRows: LEVEL1, storage: null });
  const target = {};
  installTestHook(target, { hostname: 'localhost', search: '?test' }, game);
  const read = () => JSON.parse(target.render_game_to_text());
  assert.deepEqual(read(), { scene: 'title', score: null, lives: null, health: null, playerX: null, playerY: null });
  game.world = createWorld(LEVEL1);
  game.scene = 'playing';
  game.world.score = 50;
  const { x, y, health } = game.world.player;
  assert.deepEqual(read(), { scene: 'playing', score: 50, lives: 3, health, playerX: x, playerY: y });
});
