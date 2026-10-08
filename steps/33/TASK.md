# Step 33: Guard patrol

**Goal:** The first enemy. It walks back and forth and turns around at walls and ledges.

**Edit:** `public/src/guard.js`
**Read:** `public/src/physics.js`, `public/src/level.js`, `public/src/constants.js`

## Instructions
Create `public/src/guard.js`:
```js
import { TILE, GUARD_SPEED, GUARD_HEALTH, KILL_POINTS } from './constants.js';
import { isSolid, isOneWay } from './level.js';
import { applyGravity, moveX, moveY } from './physics.js';

export function createGuard(x, y) {
  return {
    type: 'guard', x, y, w: 24, h: 40, vx: 0, vy: 0, onGround: false, facing: -1,
    health: GUARD_HEALTH, alive: true, points: KILL_POINTS, lastHitAttackId: 0, state: 'walk',
  };
}

// Is there ground (solid or one-way) just in front of the guard's feet?
export function hasFloorAhead(g, level) {
  const aheadX = g.facing > 0 ? g.x + g.w : g.x - 1;
  const tx = Math.floor(aheadX / TILE);
  const ty = Math.floor((g.y + g.h) / TILE);
  return isSolid(level, tx, ty) || isOneWay(level, tx, ty);
}

export function updateGuard(g, world, dt) {
  const level = world.level;
  g.vx = g.facing * GUARD_SPEED;
  applyGravity(g, dt);
  moveX(g, level, dt);
  moveY(g, level, dt);
  // moveX sets vx to 0 when the guard walks into a wall
  if (g.onGround && (g.vx === 0 || !hasFloorAhead(g, level))) g.facing = -g.facing;
}
```

## Check
`npm test` passes.

## Done
Tick step 33 in STATUS.md and commit: `Step 33: Guard patrol`.
