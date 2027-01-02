import { createWorld, updateWorld } from './world.js';
import { loadHighScore, saveHighScore } from './highscore.js';
import { wasPressed } from './input.js';
import { createFeel, playFx, updateFeel } from './feel.js';
import { loadReducedShake, saveReducedShake } from './settings.js';

export function createGame({ levelRows, storage, prefersReducedMotion = false }) {
  return {
    scene: 'title', world: null, levelRows, storage, highScore: loadHighScore(storage),
    feel: createFeel(), reducedShake: loadReducedShake(storage, prefersReducedMotion),
    buffered: new Set(), // keys pressed during hit-stop
  };
}

function finish(game, scene) {
  game.scene = scene;
  const score = game.world.score;
  if (score > game.highScore) game.highScore = score;
  saveHighScore(game.storage, score);
}

export function updateGame(game, input, dt) {
  if (wasPressed(input, 'shake')) {
    game.reducedShake = !game.reducedShake;
    saveReducedShake(game.storage, game.reducedShake);
  }
  switch (game.scene) {
    case 'title':
      if (wasPressed(input, 'start')) {
        game.world = createWorld(game.levelRows);
        game.feel = createFeel();
        game.buffered.clear();
        game.scene = 'playing';
      }
      break;
    case 'playing':
      if (wasPressed(input, 'pause')) {
        game.scene = 'paused';
        break;
      }
      if (game.feel.stop > 0) {
        // hit-stop: the world holds still, and key presses wait for it to end
        for (const code of input.pressed) game.buffered.add(code);
        updateFeel(game.feel, dt);
        break;
      }
      for (const code of game.buffered) input.pressed.add(code);
      game.buffered.clear();
      updateWorld(game.world, input, dt);
      updateFeel(game.feel, dt);
      for (const fx of game.world.fx) playFx(game.feel, fx);
      game.world.fx.length = 0;
      if (game.world.gameOver) finish(game, 'gameover');
      else if (game.world.won) finish(game, 'win');
      break;
    case 'paused':
      if (wasPressed(input, 'pause')) game.scene = 'playing';
      break;
    case 'gameover':
    case 'win':
      updateFeel(game.feel, dt); // let the last effects settle
      if (wasPressed(input, 'start')) {
        game.scene = 'title';
        game.world = null;
      }
      break;
  }
}

export function onBlur(game) {
  if (game.scene === 'playing') game.scene = 'paused';
}
