# Step 41: HUD

**Goal:** Show health, apples, gems, score and lives on screen.

**Edit:** `public/src/hud.js`, `public/src/render.js`

## Instructions
1. Create `public/src/hud.js`:
   ```js
   export function drawHud(ctx, world) {
     const p = world.player;
     ctx.fillStyle = '#ff80ab';
     for (let i = 0; i < p.health; i++) ctx.fillRect(10 + i * 16, 10, 12, 12);
     ctx.fillStyle = '#ffffff';
     ctx.font = '16px monospace';
     ctx.textAlign = 'left';
     ctx.fillText(`Apples: ${p.apples}`, 10, 42);
     ctx.fillText(`Gems: ${world.gems}`, 140, 42);
     ctx.fillText(`Score: ${world.score}`, 440, 22);
     ctx.fillText(`Lives: ${world.lives}`, 540, 42);
     // (step 44) boss health bar
   }
   ```
2. In `public/src/render.js`, import `drawHud` from `./hud.js` and call `drawHud(ctx, world);` as
   the **last** line of `drawWorld`.

## Check
`npm test` passes.

## Manual check
Play the test level. Collect the gems, apple and heart, and watch the numbers change. Get hit by
the guard, the pots and the coals. Fall into the pit: you respawn (at the gold checkpoint if you
touched it). After 3 deaths the game stops updating; the game-over screen comes in step 46.

## Done
Tick step 41 in STATUS.md and commit: `Step 41: HUD`.
