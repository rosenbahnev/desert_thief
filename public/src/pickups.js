import { MAX_APPLES, APPLE_PICKUP, GEM_POINTS, MAX_HEALTH, PLAYER_W, PLAYER_H } from './constants.js';
import { aabbOverlap } from './math.js';

export function createPickup(type, x, y) {
  return { type, x, y, w: 16, h: type === 'checkpoint' ? 32 : 16, alive: true, activated: false };
}

export function collectPickups(world) {
  const p = world.player;
  for (const pk of world.pickups) {
    if (!pk.alive || !aabbOverlap(pk, p)) continue;
    if (pk.type === 'apple') {
      p.apples = Math.min(MAX_APPLES, p.apples + APPLE_PICKUP);
      pk.alive = false;
      world.events.push('pickup');
    } else if (pk.type === 'gem') {
      world.gems += 1;
      world.score += GEM_POINTS;
      world.fx.push({ type: 'gem', x: pk.x + pk.w / 2, y: pk.y + pk.h / 2 });
      pk.alive = false;
      world.events.push('pickup');
    } else if (pk.type === 'heart') {
      p.health = Math.min(MAX_HEALTH, p.health + 1);
      pk.alive = false;
      world.events.push('pickup');
    } else if (pk.type === 'checkpoint' && !pk.activated) {
      pk.activated = true; // checkpoints stay in the world
      world.checkpoint = { x: pk.x + pk.w / 2 - PLAYER_W / 2, y: pk.y + pk.h - PLAYER_H };
      world.events.push('pickup');
    }
  }
}
