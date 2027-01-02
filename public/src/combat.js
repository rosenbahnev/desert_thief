import { ATTACK_TIME, SWORD_W, SWORD_H, INVULN_TIME, KNOCKBACK_X, KNOCKBACK_Y } from './constants.js';
import { wasPressed } from './input.js';
import { aabbOverlap } from './math.js';

export function updateAttack(p, input, dt) {
  if (p.attackTimer > 0) p.attackTimer -= dt;
  if (wasPressed(input, 'attack') && p.attackTimer <= 0) {
    p.attackTimer = ATTACK_TIME;
    p.attackId += 1;
  }
}

export function getSwordHitbox(p) {
  if (p.attackTimer <= 0) return null;
  return { x: p.facing > 0 ? p.x + p.w : p.x - SWORD_W, y: p.y + 10, w: SWORD_W, h: SWORD_H };
}

// Returns true if this hit killed the enemy.
export function damageEnemy(e, amount) {
  if (!e.alive || e.invulnerable) return false;
  e.health -= amount;
  if (e.health <= 0) {
    e.alive = false;
    return true;
  }
  return false;
}

function hitEnemy(world, e) {
  const killed = damageEnemy(e, 1);
  if (killed) world.score += e.points;
  // (step 43) boss win
  if (killed && e.type === 'boss') world.won = true;
  world.events.push('hit');
  if (killed && e.type === 'boss') world.events.push('win');
  return killed;
}

export function resolveCombat(world) {
  const p = world.player;
  // Sword: each swing (attackId) can hit each enemy only once.
  const sword = getSwordHitbox(p);
  for (const e of world.enemies) {
    if (!e.alive) continue;
    if (sword && aabbOverlap(sword, e) && e.lastHitAttackId !== p.attackId) {
      e.lastHitAttackId = p.attackId;
      const blocked = e.invulnerable;
      const killed = hitEnemy(world, e);
      if (!blocked) {
        world.fx.push({
          type: 'swordHit', target: e, killed, dir: p.facing,
          x: p.facing > 0 ? Math.max(sword.x, e.x) : Math.min(sword.x + sword.w, e.x + e.w),
          y: sword.y + sword.h / 2,
        });
      }
    }
  }
  // Player apples
  for (const pr of world.projectiles) {
    if (!pr.alive || pr.owner !== 'player') continue;
    for (const e of world.enemies) {
      if (e.alive && aabbOverlap(pr, e)) {
        pr.alive = false;
        hitEnemy(world, e);
        break;
      }
    }
  }
  // (step 36) enemies hurt the player
  for (const e of world.enemies) {
    if (e.alive && aabbOverlap(e, p) && damagePlayer(p, 1, e.x + e.w / 2)) world.events.push('hurt');
  }
  for (const pr of world.projectiles) {
    if (pr.alive && pr.owner === 'enemy' && aabbOverlap(pr, p)) {
      pr.alive = false;
      if (damagePlayer(p, 1, pr.x + pr.w / 2)) world.events.push('hurt');
    }
  }
}

// fromX = x position the damage came from. Returns true if damage was applied.
export function damagePlayer(p, amount, fromX) {
  if (p.invuln > 0) return false;
  p.health -= amount;
  p.invuln = INVULN_TIME;
  p.vx = (p.x + p.w / 2 < fromX ? -1 : 1) * KNOCKBACK_X;
  p.vy = -KNOCKBACK_Y;
  p.onGround = false;
  p.climbing = false;
  return true;
}
