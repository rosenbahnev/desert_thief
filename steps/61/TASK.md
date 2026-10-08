# Step 61: Game events trigger sounds

**Goal:** The game logic records events (like 'jump') in `world.events`, and `main.js` plays a
sound for each one.

**Edit:** `public/src/world.js`, `public/src/combat.js`, `public/src/pickups.js`, `public/src/boss.js`, `public/src/main.js`

## Instructions
1. `public/src/world.js`, in `updateWorld`:
   - Just before `updatePlayer(...)`:
     ```js
     const wasOnGround = p.onGround;
     const prevAttackId = p.attackId;
     ```
   - Just after `updatePlayer(...)`:
     ```js
     if (wasOnGround && p.vy < 0 && !p.climbing) world.events.push('jump');
     if (p.attackId !== prevAttackId) world.events.push('swing');
     ```
   - Change the throw line to:
     `if (wasPressed(input, 'throw') && throwApple(p, world.projectiles)) world.events.push('throw');`
   - Change the coal line to:
     `if (coal && damagePlayer(p, 1, coal.tx * TILE + TILE / 2)) world.events.push('hurt');`
2. `public/src/combat.js`:
   - In `hitEnemy`, before `return killed;`:
     ```js
     world.events.push('hit');
     if (killed && e.type === 'boss') world.events.push('win');
     ```
   - In `resolveCombat`, change both `damagePlayer(...)` calls to
     `if (damagePlayer(...)) world.events.push('hurt');` (keep the same arguments).
3. `public/src/pickups.js`: inside **each** of the four branches (apple, gem, heart, checkpoint),
   add `world.events.push('pickup');`. Remove the `(step 61)` comment.
4. `public/src/boss.js`: in the wake-up code, add `world.events.push('boss');`.
5. Replace `public/src/main.js` with:
   ```js
   import { createInput, attachInput, endFrame, wasPressed } from './input.js';
   import { startLoop } from './loop.js';
   import { createGame, updateGame } from './game.js';
   import { renderGame } from './screens.js';
   import { loadImages, ASSET_MANIFEST } from './assets.js';
   import { createSfx } from './sfx.js';
   import { LEVEL1 } from './levels/level1.js';

   const canvas = document.getElementById('game');
   const ctx = canvas.getContext('2d');
   const input = createInput();
   attachInput(input, window);

   const sfx = createSfx(window.AudioContext || window.webkitAudioContext);
   window.addEventListener('keydown', () => sfx.unlock());
   window.addEventListener('pointerdown', () => sfx.unlock());

   let storage = null;
   try { storage = window.localStorage; } catch { storage = null; }
   const game = createGame({ levelRows: LEVEL1, storage });

   const assets = await loadImages(ASSET_MANIFEST, Image);

   startLoop(
     (dt) => {
       if (wasPressed(input, 'mute')) sfx.toggleMute();
       updateGame(game, input, dt);
       if (game.world) {
         for (const ev of game.world.events) sfx.play(ev);
         game.world.events.length = 0;
       }
       endFrame(input);
     },
     () => renderGame(ctx, game, assets),
   );
   ```

## Check
`npm test` passes.

## Manual check
Jumping, swinging, throwing, hitting, collecting, getting hurt, the boss waking and winning each
make a sound. M mutes and unmutes.

## Done
Tick step 61 in STATUS.md and commit: `Step 61: Sound events`.
