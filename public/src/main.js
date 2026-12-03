import { TILE, PLAYER_W, PLAYER_H } from './constants.js';
import { parseLevel } from './level.js';
import { clearScreen, drawLevel, drawPlayer } from './render.js';
import { createCamera, updateCamera } from './camera.js';
import { startLoop } from './loop.js';
import { createInput, attachInput, endFrame } from './input.js';
import { createPlayer, updatePlayer } from './player.js';
import { TEST_LEVEL } from './levels/test-level.js';

const ctx = document.getElementById('game').getContext('2d');
const level = parseLevel(TEST_LEVEL);
const spawn = level.spawns.find((s) => s.type === 'player');
const player = createPlayer(spawn.tx * TILE + (TILE - PLAYER_W) / 2, (spawn.ty + 1) * TILE - PLAYER_H);
const cam = createCamera();
const input = createInput();
attachInput(input, window);

startLoop(
  (dt) => {
    updatePlayer(player, input, level, dt);
    updateCamera(cam, player, level.width * TILE, level.height * TILE);
    endFrame(input);
  },
  () => {
    clearScreen(ctx);
    drawLevel(ctx, level, cam);
    drawPlayer(ctx, player, cam);
  },
);
