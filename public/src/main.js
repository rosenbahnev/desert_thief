import { createInput, attachInput, endFrame } from './input.js';
import { startLoop } from './loop.js';
import { createGame, updateGame } from './game.js';
import { renderGame } from './screens.js';
import { LEVEL1 } from './levels/level1.js';

const ctx = document.getElementById('game').getContext('2d');
const input = createInput();
attachInput(input, window);

let storage = null;
try { storage = window.localStorage; } catch { storage = null; }

const game = createGame({ levelRows: LEVEL1, storage });

startLoop(
  (dt) => { updateGame(game, input, dt); endFrame(input); },
  () => renderGame(ctx, game),
);
