# Step 05: Constants

**Goal:** Put every tuning number of the game in one file.

**Edit:** `public/src/constants.js`

## Instructions
Create `public/src/constants.js` with exactly this content:
```js
// Screen and timing
export const TILE = 32, VIEW_W = 640, VIEW_H = 360, STEP = 1 / 60;
// Physics
export const GRAVITY = 1800, MAX_FALL = 900;
export const RUN_ACCEL = 2400, RUN_MAX = 220, FRICTION = 2000;
export const JUMP_SPEED = 620, JUMP_CUT = 200, COYOTE_TIME = 0.1, JUMP_BUFFER = 0.1, CLIMB_SPEED = 120;
// Player
export const PLAYER_W = 20, PLAYER_H = 40, MAX_HEALTH = 5, START_APPLES = 10, MAX_APPLES = 99, START_LIVES = 3;
export const ATTACK_TIME = 0.3, SWORD_W = 28, SWORD_H = 20;
export const APPLE_SPEED = 420, APPLE_UP = 180, THROW_COOLDOWN = 0.25, PROJECTILE_LIFE = 3;
export const INVULN_TIME = 1.0, RESPAWN_INVULN = 2.0, KNOCKBACK_X = 220, KNOCKBACK_Y = 300;
// Enemies
export const GUARD_SPEED = 60, GUARD_CHASE_SPEED = 110, GUARD_SIGHT = 200, GUARD_HEALTH = 2;
export const THROWER_RANGE = 320, THROW_INTERVAL = 2.0, POT_SPEED = 120;
export const BOSS_HEALTH = 8, BOSS_WAKE_RANGE = 400, BOSS_IDLE_TIME = 1.5, BOSS_SHOT_INTERVAL = 0.3,
  BOSS_SHOTS = 3, BOSS_VULNERABLE_TIME = 2.0, FIREBALL_SPEED = 200, ARENA_OFFSET = 500;
// Score and pickups
export const APPLE_PICKUP = 5, GEM_POINTS = 50, KILL_POINTS = 100, THROWER_POINTS = 150, BOSS_POINTS = 5000;
```

## Check
`npm test` passes.

## Done
Tick step 05 in STATUS.md and commit: `Step 05: Constants`.
