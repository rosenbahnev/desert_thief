export function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

export function approach(v, target, delta) {
  if (v < target) return Math.min(v + delta, target);
  return Math.max(v - delta, target);
}

export function sign(v) {
  return v > 0 ? 1 : v < 0 ? -1 : 0;
}

export function aabbOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
