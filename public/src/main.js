import { startLoop } from './loop.js';
import { createInput, attachInput, endFrame } from './input.js';
import { createWorld, updateWorld } from './world.js';
import { drawWorld } from './render.js';
import { TEST_LEVEL } from './levels/test-level.js';

const ctx = document.getElementById('game').getContext('2d');
const input = createInput();
attachInput(input, window);
const world = createWorld(TEST_LEVEL);

startLoop(
  (dt) => { updateWorld(world, input, dt); endFrame(input); },
  () => drawWorld(ctx, world),
);
