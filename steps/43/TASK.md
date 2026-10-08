# Step 43: Beating the boss wins

**Goal:** The boss can only be hurt while vulnerable, and killing it wins the game.

**Edit:** `public/src/combat.js`

## Instructions
`damageEnemy` already ignores enemies with `invulnerable === true` (step 35), so nothing changes there.
In `hitEnemy` in `public/src/combat.js`, at the `(step 43)` comment, add:
```js
if (killed && e.type === 'boss') world.won = true;
```

## Check
`npm test` passes.

## Done
Tick step 43 in STATUS.md and commit: `Step 43: Beating the boss wins`.
