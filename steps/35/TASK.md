# Step 35: Hitting enemies

**Goal:** The sword and thrown apples damage enemies. Killing an enemy gives points.

**Edit:** `public/src/combat.js`, `public/src/world.js`
**Read:** `public/src/math.js`

## Instructions
1. Add to `public/src/combat.js` (keep `updateAttack` and `getSwordHitbox`; import `aabbOverlap`
   from `./math.js`):
   ```js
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
     // (step 43) boss win, (step 61) events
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
         hitEnemy(world, e);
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
   }
   ```
2. In `public/src/world.js`, import `resolveCombat` from `./combat.js` and call
   `resolveCombat(world);` at the `(step 35)` comment.

## Check
`npm test` passes.

## Manual check
Two sword hits (X) or two apples (C) kill the guard.

## Done
Tick step 35 in STATUS.md and commit: `Step 35: Hitting enemies`.
