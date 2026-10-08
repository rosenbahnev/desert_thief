# Step 30: Projectile flight

**Goal:** Projectiles fly (and fall, if they have gravity), and break on walls or after 3 seconds.

**Edit:** `public/src/projectiles.js`
**Read:** `public/src/constants.js`, `public/src/level.js`

## Instructions
Add to `public/src/projectiles.js` (import `GRAVITY`, `PROJECTILE_LIFE` and `TILE` from
`./constants.js`, and `isSolid` from `./level.js`):
```js
export function updateProjectile(pr, level, dt) {
  if (pr.gravity) pr.vy += GRAVITY * dt;
  pr.x += pr.vx * dt;
  pr.y += pr.vy * dt;
  pr.age += dt;
  const tx = Math.floor((pr.x + pr.w / 2) / TILE);
  const ty = Math.floor((pr.y + pr.h / 2) / TILE);
  if (isSolid(level, tx, ty) || pr.age > PROJECTILE_LIFE) pr.alive = false;
}
```

## Check
`npm test` passes.

## Done
Tick step 30 in STATUS.md and commit: `Step 30: Projectile flight`.
