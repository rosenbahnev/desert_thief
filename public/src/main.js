import { createInput, attachInput, endFrame, wasPressed } from './input.js';
import { startLoop } from './loop.js';
import { createGame, updateGame, onBlur } from './game.js';
import { renderGame } from './screens.js';
import { loadImages, ASSET_MANIFEST } from './assets.js';
import { createSfx } from './sfx.js';
import { computeScale } from './screen.js';
import { VIEW_W, VIEW_H } from './constants.js';
import { bindTouch } from './touch.js';
import { LEVEL1 } from './levels/level1.js';
import { installTestHook } from './testhook.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function resize() {
  const s = computeScale(window.innerWidth, window.innerHeight);
  canvas.style.width = `${VIEW_W * s}px`;
  canvas.style.height = `${VIEW_H * s}px`;
}
window.addEventListener('resize', resize);
resize();

const input = createInput();
attachInput(input, window);
bindTouch(document, input);

const sfx = createSfx(window.AudioContext || window.webkitAudioContext);
window.addEventListener('keydown', () => sfx.unlock());
window.addEventListener('pointerdown', () => sfx.unlock());

let storage = null;
try { storage = window.localStorage; } catch { storage = null; }
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const game = createGame({ levelRows: LEVEL1, storage, prefersReducedMotion });
installTestHook(window, window.location, game);
window.addEventListener('blur', () => onBlur(game));
document.addEventListener('visibilitychange', () => { if (document.hidden) onBlur(game); });

const assets = await loadImages(ASSET_MANIFEST, Image);

startLoop(
  (dt) => {
    if (wasPressed(input, 'mute')) sfx.toggleMute();
    updateGame(game, input, dt);
    if (game.world) {
      for (const ev of game.world.events) sfx.play(ev);
      game.world.events.length = 0;
    }
    endFrame(input);
  },
  () => renderGame(ctx, game, assets),
);
