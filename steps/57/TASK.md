# Step 57: Sprite drawing with fallback

**Goal:** Draw animated sprites when images are loaded, and the old colored rectangles when they are not.

**Edit:** `public/src/sprites.js`, `public/src/render.js`
**Read:** `public/src/animation.js`

## Instructions
1. Create `public/src/sprites.js`. The frame numbers are placeholders that step 58 matches to the real art.
   ```js
   import { getFrameIndex, frameRect } from './animation.js';

   // fw/fh = frame size, columns = frames per row in the sheet,
   // ox/oy = where the frame's top-left is drawn relative to the entity's top-left.
   export const SPRITES = {
     player: {
       image: 'player', fw: 48, fh: 48, columns: 8, ox: -14, oy: -8,
       anims: {
         idle: { start: 0, frames: 4, fps: 6 },
         run: { start: 8, frames: 6, fps: 12 },
         jump: { start: 16, frames: 1, fps: 1 },
         fall: { start: 17, frames: 1, fps: 1 },
         attack: { start: 24, frames: 4, fps: 14 },
         climb: { start: 32, frames: 4, fps: 8 },
       },
     },
     guard: {
       image: 'guard', fw: 48, fh: 48, columns: 8, ox: -12, oy: -8,
       anims: { walk: { start: 0, frames: 4, fps: 6 }, chase: { start: 8, frames: 4, fps: 10 } },
     },
     thrower: {
       image: 'thrower', fw: 32, fh: 32, columns: 4, ox: -4, oy: 0,
       anims: { idle: { start: 0, frames: 2, fps: 2 }, throw: { start: 2, frames: 2, fps: 8 } },
     },
     boss: {
       image: 'boss', fw: 64, fh: 80, columns: 4, ox: -8, oy: -16,
       anims: {
         sleep: { start: 0, frames: 1, fps: 1 }, idle: { start: 0, frames: 2, fps: 2 },
         cast: { start: 4, frames: 4, fps: 10 }, vulnerable: { start: 8, frames: 2, fps: 4 },
       },
     },
   };

   const FALLBACK_COLORS = { player: '#4fc3f7', guard: '#c62828', thrower: '#8e24aa', boss: '#311b92' };

   export function drawEntity(ctx, assets, e, cam, time) {
     const def = SPRITES[e.type];
     const img = def && assets ? assets[def.image] : null;
     const x = Math.round(e.x - cam.x);
     const y = Math.round(e.y - cam.y);
     if (!img) {
       ctx.fillStyle = e.type === 'boss' && !e.invulnerable ? '#ffeb3b' : FALLBACK_COLORS[e.type] || '#ffffff';
       ctx.fillRect(x, y, e.w, e.h);
       return;
     }
     const anim = def.anims[e.state] || Object.values(def.anims)[0];
     const index = anim.start + getFrameIndex(anim.frames, anim.fps, time);
     const { sx, sy } = frameRect(index, def.fw, def.fh, def.columns);
     const dx = x + def.ox;
     const dy = y + def.oy;
     if (e.facing < 0) {
       // mirror around the entity's center line
       const cx = x + e.w / 2;
       ctx.save();
       ctx.translate(cx, 0);
       ctx.scale(-1, 1);
       ctx.drawImage(img, sx, sy, def.fw, def.fh, dx - cx, dy, def.fw, def.fh);
       ctx.restore();
     } else {
       ctx.drawImage(img, sx, sy, def.fw, def.fh, dx, dy, def.fw, def.fh);
     }
   }
   ```
2. In `public/src/render.js` (import `drawEntity` from `./sprites.js`):
   - Change `drawPlayer` to `drawPlayer(ctx, p, cam, assets = {}, time = 0)`. Keep the flashing
     check as the first line. Then, if `assets.player` exists, call `drawEntity(ctx, assets, p, cam, time)`
     and return. Otherwise keep the old rectangle and eye code.
   - Change `drawWorld` to `drawWorld(ctx, world, assets = {})`:
     - enemies: `for (const e of world.enemies) drawEntity(ctx, assets, e, cam, world.time);`
       (this replaces the old enemy loop; the yellow vulnerable boss is now inside `drawEntity`)
     - player: `drawPlayer(ctx, world.player, cam, assets, world.time);`
   - `renderGame` in `screens.js` already passes `assets` to `drawWorld`.

## Check
`npm test` passes.

## Done
Tick step 57 in STATUS.md and commit: `Step 57: Sprite drawing`.
