import { getFrameIndex, frameRect } from './animation.js';

// fw/fh = frame size, columns = frames per row in the sheet,
// ox/oy = where the frame's top-left is drawn relative to the entity's top-left.
export const SPRITES = {
  // Sheets are built by scripts/build-sprites.py. oy puts the feet (the pivot row of each frame) on the hitbox bottom.
  // Cyberpunk Ninja: feet 49 px down each 56 px frame.
  player: {
    image: 'player', fw: 56, fh: 56, columns: 8, ox: -18, oy: -9,
    anims: {
      idle: { start: 0, frames: 12, fps: 9 },
      run: { start: 16, frames: 8, fps: 12 },
      jump: { start: 24, frames: 1, fps: 1 },
      fall: { start: 25, frames: 1, fps: 1 },
      attack: { start: 26, frames: 4, fps: 14 },
      climb: { start: 25, frames: 1, fps: 1 }, // the pack has no climb animation
    },
  },
  // Goblin: feet 41 px down each 36x44 frame (hitbox 24x40).
  guard: {
    image: 'guard', fw: 36, fh: 44, columns: 12, ox: -6, oy: -1,
    anims: { walk: { start: 0, frames: 12, fps: 12 }, chase: { start: 12, frames: 8, fps: 12 } },
  },
  // Orc: feet 47 px down each 40x48 frame (hitbox 24x32, so the orc stands taller than its hitbox).
  thrower: {
    image: 'thrower', fw: 40, fh: 48, columns: 4, ox: -8, oy: -15,
    anims: { idle: { start: 0, frames: 1, fps: 1 }, throw: { start: 1, frames: 2, fps: 8 } },
  },
  boss: {
    // Demon slime: a wide frame, because the cleave swings far in front of the demon.
    image: 'boss', fw: 190, fh: 90, columns: 8, ox: -71, oy: -24,
    anims: {
      sleep: { start: 0, frames: 1, fps: 1 }, idle: { start: 0, frames: 6, fps: 8 },
      cast: { start: 8, frames: 15, fps: 16 }, vulnerable: { start: 24, frames: 10, fps: 10 }, // flashes with a glow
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
