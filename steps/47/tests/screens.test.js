import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { readdirSync } from 'node:fs';
import { createFakeCtx } from './helpers/fakeCtx.js';
import { createGame } from '../public/src/game.js';
import { createWorld } from '../public/src/world.js';
import { renderGame } from '../public/src/screens.js';

const ROWS = ['..........', '.P........', '##########'];

const textsFor = (scene) => {
  const g = createGame({ levelRows: ROWS, storage: null });
  if (scene !== 'title') g.world = createWorld(ROWS);
  g.scene = scene;
  const ctx = createFakeCtx();
  renderGame(ctx, g);
  return ctx.calls.filter(c => c.name === 'fillText').map(c => String(c.args[0]));
};

test('each scene shows its text', () => {
  assert.ok(textsFor('title').includes('PRESS ENTER'));
  assert.ok(textsFor('title').some(t => t.startsWith('HIGH SCORE')));
  assert.ok(textsFor('paused').includes('PAUSED'));
  assert.ok(textsFor('gameover').includes('GAME OVER'));
  assert.ok(textsFor('win').includes('YOU WIN'));
});

test('every module (except main.js) loads in Node', async () => {
  const dir = new URL('../public/src/', import.meta.url);
  for (const f of readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'main.js')) {
    await import(new URL(f, dir));
  }
});
