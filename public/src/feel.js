import { VIEW_W, VIEW_H, TILE } from './constants.js';
import { clamp } from './math.js';

// Visual feedback ("game feel"). Nothing in this file changes positions, hitboxes or health.
// The world reports what happened in world.fx; playFx turns each entry into a small effect.

// trauma = camera shake, stop = freeze in seconds, sparks = number of particles.
export const FEEL = {
  swordHit: { trauma: 0.45, stop: 0.04, sparks: 5 },
  swordKill: { trauma: 0.55, stop: 0.06, sparks: 9 },
  hurt: { trauma: 0.7, stop: 0.05, sparks: 0 },
  land: { trauma: 0, stop: 0, sparks: 4 },
  gem: { trauma: 0, stop: 0, sparks: 6 },
};
export const SHAKE_X = 6, SHAKE_Y = 4, TRAUMA_DECAY = 2.5;
export const LAND_MIN_SPEED = 300, LAND_FULL_SPEED = 900;
export const SQUASH_TIME = 0.14, SQUASH_MAX = 0.14;
export const RECOIL_TIME = 0.1, RECOIL_PX = 3;
export const TINT_TIME = 0.25, TINT_ALPHA = 0.14;
export const MAX_SPARKS = 40;

export function createFeel() {
  return {
    trauma: 0, time: 0, stop: 0, sparks: [],
    squash: 0, squashTimer: 0, tintTimer: 0,
    recoil: null, // { target, dir, timer }
  };
}

// Sparks are spread evenly between two angles (radians, y grows down).
function burst(feel, n, x, y, from, to, speed, gravity, life, color) {
  for (let i = 0; i < n && feel.sparks.length < MAX_SPARKS; i++) {
    const a = from + ((to - from) * (i + 0.5)) / n;
    const s = speed * (i % 2 ? 0.65 : 1);
    feel.sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, gravity, life, age: 0, color });
  }
}

export function playFx(feel, fx) {
  const name = fx.type === 'swordHit' && fx.killed ? 'swordKill' : fx.type;
  const f = FEEL[name];
  if (!f) return;
  feel.trauma = Math.min(1, feel.trauma + f.trauma);
  feel.stop = Math.max(feel.stop, f.stop); // overlapping hits never add up
  if (fx.type === 'swordHit') {
    const mid = fx.dir > 0 ? 0 : Math.PI;
    burst(feel, f.sparks, fx.x, fx.y, mid - 1, mid + 1, 130, 300, 0.22, '#fff3c4');
    feel.recoil = { target: fx.target, dir: fx.dir, timer: RECOIL_TIME };
  } else if (fx.type === 'hurt') {
    feel.tintTimer = TINT_TIME;
  } else if (fx.type === 'land') {
    feel.squash = SQUASH_MAX * Math.min(1, fx.speed / LAND_FULL_SPEED);
    feel.squashTimer = SQUASH_TIME;
    burst(feel, f.sparks / 2, fx.x - 6, fx.y - 2, Math.PI, Math.PI + 0.7, 60, 60, 0.25, '#e6d3a3');
    burst(feel, f.sparks / 2, fx.x + 6, fx.y - 2, 0, -0.7, 60, 60, 0.25, '#e6d3a3');
  } else if (fx.type === 'gem') {
    burst(feel, f.sparks, fx.x, fx.y, 0, Math.PI * 2, 60, -40, 0.35, '#9df3ff');
  }
}

// Runs on real time, so effects also settle while hit-stop holds the world still.
export function updateFeel(feel, dt) {
  feel.time += dt;
  feel.trauma = Math.max(0, feel.trauma - TRAUMA_DECAY * dt);
  feel.stop = Math.max(0, feel.stop - dt);
  feel.squashTimer = Math.max(0, feel.squashTimer - dt);
  feel.tintTimer = Math.max(0, feel.tintTimer - dt);
  if (feel.recoil && (feel.recoil.timer -= dt) <= 0) feel.recoil = null;
  for (const s of feel.sparks) {
    s.age += dt;
    s.vy += s.gravity * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
  feel.sparks = feel.sparks.filter((s) => s.age < s.life);
}

// The camera to draw with. Returns a copy: the real camera never shakes.
export function shakenCamera(cam, feel, level, reducedShake) {
  if (reducedShake || feel.trauma <= 0) return cam;
  const shake = feel.trauma * feel.trauma;
  const t = feel.time * 30;
  const x = cam.x + Math.round(SHAKE_X * shake * Math.sin(t * 1.7 + 1));
  const y = cam.y + Math.round(SHAKE_Y * shake * Math.sin(t * 2.3 + 1));
  // stay inside the level, so the edge never shows
  return {
    x: clamp(x, 0, Math.max(0, level.width * TILE - VIEW_W)),
    y: clamp(y, 0, Math.max(0, level.height * TILE - VIEW_H)),
  };
}

// Player drawing scale: wide and low on impact, easing back to 1.
export function squashScale(feel) {
  const k = feel.squashTimer / SQUASH_TIME;
  const s = feel.squash * k * k;
  return { sx: 1 + s, sy: 1 - s };
}

// How far (px) to draw an enemy from its real position after a sword hit.
export function recoilOffset(feel, e) {
  const r = feel.recoil;
  return r && r.target === e ? Math.round(r.dir * RECOIL_PX * (r.timer / RECOIL_TIME)) : 0;
}

export function drawSparks(ctx, feel, cam) {
  for (const s of feel.sparks) {
    const size = s.age < s.life / 2 ? 3 : 2;
    ctx.fillStyle = s.color;
    ctx.fillRect(Math.round(s.x - cam.x), Math.round(s.y - cam.y), size, size);
  }
}

export function drawTint(ctx, feel) {
  if (feel.tintTimer <= 0) return;
  ctx.fillStyle = `rgba(200, 30, 30, ${(TINT_ALPHA * feel.tintTimer) / TINT_TIME})`;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}
