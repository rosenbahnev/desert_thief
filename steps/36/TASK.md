# Step 36: The player gets hurt

**Goal:** Enemies and enemy projectiles hurt the player. Being hurt knocks the player back and
gives a short invulnerability, during which the player flashes.

**Edit:** `public/src/combat.js`, `public/src/player.js`, `public/src/render.js`
**Read:** `public/src/constants.js`

## Instructions
1. Add to `public/src/combat.js` (import `INVULN_TIME`, `KNOCKBACK_X` and `KNOCKBACK_Y`):
   ```js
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
   ```
   At the `(step 36)` comment in `resolveCombat` add:
   ```js
   for (const e of world.enemies) {
     if (e.alive && aabbOverlap(e, p)) damagePlayer(p, 1, e.x + e.w / 2);
   }
   for (const pr of world.projectiles) {
     if (pr.alive && pr.owner === 'enemy' && aabbOverlap(pr, p)) {
       pr.alive = false;
       damagePlayer(p, 1, pr.x + pr.w / 2);
     }
   }
   ```
2. In `public/src/player.js`, add as the first line of `updatePlayer`:
   `if (p.invuln > 0) p.invuln -= dt;`
3. In `public/src/render.js`, add as the first line of `drawPlayer`:
   `if (p.invuln > 0 && Math.floor(p.invuln * 10) % 2 === 1) return; // flashing`

## Check
`npm test` passes.

## Manual check
Touching the guard knocks you back and makes you flash.

## Done
Tick step 36 in STATUS.md and commit: `Step 36: Player gets hurt`.
