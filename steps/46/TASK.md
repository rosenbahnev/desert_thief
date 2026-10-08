# Step 46: Scenes

**Goal:** The game flow: title → playing ⇄ paused → game over or win → title.

**Edit:** `public/src/game.js`
**Read:** `public/src/world.js`, `public/src/highscore.js`, `public/src/input.js`

## Instructions
Create `public/src/game.js`:
```js
import { createWorld, updateWorld } from './world.js';
import { loadHighScore, saveHighScore } from './highscore.js';
import { wasPressed } from './input.js';

export function createGame({ levelRows, storage }) {
  return { scene: 'title', world: null, levelRows, storage, highScore: loadHighScore(storage) };
}

function finish(game, scene) {
  game.scene = scene;
  const score = game.world.score;
  if (score > game.highScore) game.highScore = score;
  saveHighScore(game.storage, score);
}

export function updateGame(game, input, dt) {
  switch (game.scene) {
    case 'title':
      if (wasPressed(input, 'start')) {
        game.world = createWorld(game.levelRows);
        game.scene = 'playing';
      }
      break;
    case 'playing':
      if (wasPressed(input, 'pause')) {
        game.scene = 'paused';
        break;
      }
      updateWorld(game.world, input, dt);
      if (game.world.gameOver) finish(game, 'gameover');
      else if (game.world.won) finish(game, 'win');
      break;
    case 'paused':
      if (wasPressed(input, 'pause')) game.scene = 'playing';
      break;
    case 'gameover':
    case 'win':
      if (wasPressed(input, 'start')) {
        game.scene = 'title';
        game.world = null;
      }
      break;
  }
}
```

## Check
`npm test` passes.

## Done
Tick step 46 in STATUS.md and commit: `Step 46: Scenes`.
