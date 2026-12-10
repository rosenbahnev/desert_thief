import { createInput, attachInput, endFrame } from './input.js';
import { startLoop } from './loop.js';
import { createGame, updateGame } from './game.js';
import { renderGame } from './screens.js';
import { loadImages, ASSET_MANIFEST } from './assets.js';
import { LEVEL1 } from './levels/level1.js';

const ctx = document.getElementById('game').getContext('2d');
const input = createInput();
attachInput(input, window);

let storage = null;
try { storage = window.localStorage; } catch { storage = null; }

const game = createGame({ levelRows: LEVEL1, storage });

const assets = await loadImages(ASSET_MANIFEST, Image);

startLoop(
  (dt) => { updateGame(game, input, dt); endFrame(input); },
  () => renderGame(ctx, game, assets),
);
