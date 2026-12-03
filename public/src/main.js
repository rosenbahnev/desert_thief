import { TILE, VIEW_W } from './constants.js';
import { parseLevel } from './level.js';
import { clearScreen, drawLevel } from './render.js';
import { createCamera } from './camera.js';
import { startLoop } from './loop.js';
import { createInput, attachInput, isHeld, endFrame } from './input.js';
import { clamp } from './math.js';
import { TEST_LEVEL } from './levels/test-level.js';

const ctx = document.getElementById('game').getContext('2d');
const level = parseLevel(TEST_LEVEL);
const cam = createCamera();
const input = createInput();
attachInput(input, window);

startLoop(
  (dt) => {
    const dir = (isHeld(input, 'right') ? 1 : 0) - (isHeld(input, 'left') ? 1 : 0);
    cam.x = clamp(cam.x + dir * 300 * dt, 0, level.width * TILE - VIEW_W);
    cam.y = level.height * TILE - 360;
    endFrame(input);
  },
  () => {
    clearScreen(ctx);
    drawLevel(ctx, level, { x: Math.round(cam.x), y: Math.round(cam.y) });
  },
);
