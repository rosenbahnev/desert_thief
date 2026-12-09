import { createInput, attachInput, endFrame } from './input.js';
import { startLoop } from './loop.js';
import { createGame, updateGame } from './game.js';
import { renderGame } from './screens.js';
import { TEST_LEVEL } from './levels/test-level.js';

const ctx = document.getElementById('game').getContext('2d');
const input = createInput();
attachInput(input, window);

let storage = null;
try { storage = window.localStorage; } catch { storage = null; }

const game = createGame({ levelRows: TEST_LEVEL, storage });

startLoop(
  (dt) => { updateGame(game, input, dt); endFrame(input); },
  () => renderGame(ctx, game),
);
