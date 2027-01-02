import { TILE, PLAYER_W, PLAYER_H, START_LIVES, MAX_HEALTH, RESPAWN_INVULN, BOSS_HEALTH } from './constants.js';
import { parseLevel, overlapsTile } from './level.js';
import { createPlayer, updatePlayer } from './player.js';
import { throwApple, updateProjectile } from './projectiles.js';
import { createCamera, updateCamera } from './camera.js';
import { wasPressed } from './input.js';
import { createGuard, updateGuard } from './guard.js';
import { createThrower, updateThrower } from './thrower.js';
import { createPickup, collectPickups } from './pickups.js';
import { createBoss, updateBoss } from './boss.js';
import { resolveCombat, damagePlayer } from './combat.js';
import { LAND_MIN_SPEED } from './feel.js';

const ENEMY_UPDATERS = { guard: updateGuard, thrower: updateThrower, boss: updateBoss };

// Position of an object of size w*h standing on the bottom of tile (tx, ty), centered.
export function spawnPos(tx, ty, w, h) {
  return { x: tx * TILE + (TILE - w) / 2, y: (ty + 1) * TILE - h };
}

export function spawnEntity(world, spawn) {
  switch (spawn.type) {
    // (step 34, 38, 39, 42) cases for enemies and pickups are added here
    case 'guard': {
      const pos = spawnPos(spawn.tx, spawn.ty, 24, 40);
      world.enemies.push(createGuard(pos.x, pos.y));
      break;
    }
    case 'thrower': {
      const pos = spawnPos(spawn.tx, spawn.ty, 24, 32);
      world.enemies.push(createThrower(pos.x, pos.y));
      break;
    }
    case 'apple':
    case 'gem':
    case 'heart':
    case 'checkpoint': {
      const pos = spawnPos(spawn.tx, spawn.ty, 16, spawn.type === 'checkpoint' ? 32 : 16);
      world.pickups.push(createPickup(spawn.type, pos.x, pos.y));
      break;
    }
    case 'boss': {
      const pos = spawnPos(spawn.tx, spawn.ty, 48, 64);
      world.enemies.push(createBoss(pos.x, pos.y));
      break;
    }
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
    fx: [], // what happened this step, for feel.js
    gameOver: false, won: false, bossAwake: false, arenaLeft: null,
  };
  for (const s of level.spawns) spawnEntity(world, s);
  return world;
}

export function updateWorld(world, input, dt) {
  const level = world.level;
  const p = world.player;
  const wasOnGround = p.onGround;
  const prevAttackId = p.attackId;
  const fallSpeed = p.vy;
  const healthBefore = p.health;
  updatePlayer(p, input, level, dt);
  if (wasOnGround && p.vy < 0 && !p.climbing) world.events.push('jump');
  if (p.attackId !== prevAttackId) world.events.push('swing');
  if (!wasOnGround && p.onGround && fallSpeed >= LAND_MIN_SPEED) {
    world.fx.push({ type: 'land', x: p.x + p.w / 2, y: p.y + p.h, speed: fallSpeed });
  }
  // (step 44) arena lock
  if (world.arenaLeft !== null && p.x < world.arenaLeft) {
    p.x = world.arenaLeft;
    p.vx = 0;
  }
  if (wasPressed(input, 'throw') && throwApple(p, world.projectiles)) world.events.push('throw');
  // (step 37) hot coals
  const coal = overlapsTile(level, p, '^');
  if (coal && damagePlayer(p, 1, coal.tx * TILE + TILE / 2)) world.events.push('hurt');
  // (step 34) update enemies
  for (const e of world.enemies) ENEMY_UPDATERS[e.type](e, world, dt);
  for (const pr of world.projectiles) updateProjectile(pr, level, dt);
  // (step 35) resolveCombat
  resolveCombat(world);
  if (p.health < healthBefore) world.fx.push({ type: 'hurt' });
  // (step 39) collectPickups
  collectPickups(world);
  world.projectiles = world.projectiles.filter((e) => e.alive);
  world.enemies = world.enemies.filter((e) => e.alive);
  world.pickups = world.pickups.filter((e) => e.alive);
  // (step 40) checkDeath
  checkDeath(world);
  updateCamera(world.camera, p, level.width * TILE, level.height * TILE, world.arenaLeft ?? 0);
  world.time += dt;
}

export function respawnPlayer(world) {
  const p = world.player;
  p.x = world.checkpoint.x;
  p.y = world.checkpoint.y;
  p.vx = 0;
  p.vy = 0;
  p.health = MAX_HEALTH;
  p.invuln = RESPAWN_INVULN;
  p.climbing = false;
  // apples are kept
  // (step 44) reset the boss fight
  if (world.arenaLeft !== null && world.checkpoint.x < world.arenaLeft) {
    world.arenaLeft = null;
    world.bossAwake = false;
    const boss = world.enemies.find((e) => e.type === 'boss');
    if (boss) {
      boss.state = 'sleep';
      boss.health = BOSS_HEALTH;
      boss.invulnerable = true;
    }
  }
}

export function checkDeath(world) {
  if (world.gameOver) return;
  const p = world.player;
  if (p.health <= 0 || p.y > world.level.height * TILE + 64) {
    world.lives -= 1;
    if (world.lives <= 0) world.gameOver = true;
    else respawnPlayer(world);
  }
}
