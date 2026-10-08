# Step 31: The world object

**Goal:** One object that holds everything in a running level, and one function that advances it.

**Edit:** `public/src/world.js`
**Read:** `public/src/player.js`, `public/src/projectiles.js`, `public/src/camera.js`, `public/src/level.js`, `public/src/constants.js`

## Instructions
Create `public/src/world.js` with exactly this code. The `(step NN)` comments show where later
steps add code; keep them.
```js
import { TILE, PLAYER_W, PLAYER_H, START_LIVES } from './constants.js';
import { parseLevel } from './level.js';
import { createPlayer, updatePlayer } from './player.js';
import { throwApple, updateProjectile } from './projectiles.js';
import { createCamera, updateCamera } from './camera.js';
import { wasPressed } from './input.js';

// Position of an object of size w*h standing on the bottom of tile (tx, ty), centered.
export function spawnPos(tx, ty, w, h) {
  return { x: tx * TILE + (TILE - w) / 2, y: (ty + 1) * TILE - h };
}

export function spawnEntity(world, spawn) {
  switch (spawn.type) {
    // (step 34, 38, 39, 42) cases for enemies and pickups are added here
    default:
      break;
  }
}

export function createWorld(levelRows) {
  const level = parseLevel(levelRows);
  const ps = level.spawns.find((s) => s.type === 'player');
  const pos = spawnPos(ps.tx, ps.ty, PLAYER_W, PLAYER_H);
  const world = {
    level,
    player: createPlayer(pos.x, pos.y),
    enemies: [], projectiles: [], pickups: [],
    camera: createCamera(),
    checkpoint: { x: pos.x, y: pos.y },
    score: 0, gems: 0, lives: START_LIVES, time: 0, events: [],
    gameOver: false, won: false, bossAwake: false, arenaLeft: null,
  };
  for (const s of level.spawns) spawnEntity(world, s);
  return world;
}

export function updateWorld(world, input, dt) {
  const level = world.level;
  const p = world.player;
  updatePlayer(p, input, level, dt);
  // (step 44) arena lock
  if (wasPressed(input, 'throw')) throwApple(p, world.projectiles);
  // (step 37) hot coals
  // (step 34) update enemies
  for (const pr of world.projectiles) updateProjectile(pr, level, dt);
  // (step 35) resolveCombat
  // (step 39) collectPickups
  world.projectiles = world.projectiles.filter((e) => e.alive);
  world.enemies = world.enemies.filter((e) => e.alive);
  // (step 40) checkDeath
  updateCamera(world.camera, p, level.width * TILE, level.height * TILE, world.arenaLeft ?? 0);
  world.time += dt;
}
```

## Check
`npm test` passes.

## Done
Tick step 31 in STATUS.md and commit: `Step 31: World`.
