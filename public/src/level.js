import { TILE } from './constants.js';

export const SPAWN_CHARS = { P: 'player', G: 'guard', T: 'thrower', a: 'apple', g: 'gem', h: 'heart', C: 'checkpoint', B: 'boss' };

export function parseLevel(rows) {
  for (const row of rows) {
    if (row.length !== rows[0].length) throw new Error('uneven rows');
  }
  const width = rows[0].length;
  const height = rows.length;
  const tiles = [];
  const spawns = [];
  for (let ty = 0; ty < height; ty++) {
    const line = [];
    for (let tx = 0; tx < width; tx++) {
      const ch = rows[ty][tx];
      if (Object.hasOwn(SPAWN_CHARS, ch)) {
        spawns.push({ type: SPAWN_CHARS[ch], tx, ty });
        line.push('.');
      } else {
        line.push(ch);
      }
    }
    tiles.push(line);
  }
  return { width, height, tiles, spawns };
}

export function getTile(level, tx, ty) {
  if (tx < 0 || tx >= level.width) return '#';
  if (ty < 0 || ty >= level.height) return '.';
  return level.tiles[ty][tx];
}

export function isSolid(level, tx, ty) {
  return getTile(level, tx, ty) === '#';
}

export function isOneWay(level, tx, ty) {
  return getTile(level, tx, ty) === '=';
}

export function isRope(level, tx, ty) {
  return getTile(level, tx, ty) === 'R';
}

export function isHazard(level, tx, ty) {
  return getTile(level, tx, ty) === '^';
}

export function worldToTile(px) {
  return Math.floor(px / TILE);
}

// Returns the first tile {tx, ty} covered by rect whose character is ch, or null.
export function overlapsTile(level, rect, ch) {
  const tx0 = Math.floor(rect.x / TILE), tx1 = Math.floor((rect.x + rect.w - 0.01) / TILE);
  const ty0 = Math.floor(rect.y / TILE), ty1 = Math.floor((rect.y + rect.h - 0.01) / TILE);
  for (let ty = ty0; ty <= ty1; ty++) {
    for (let tx = tx0; tx <= tx1; tx++) {
      if (getTile(level, tx, ty) === ch) return { tx, ty };
    }
  }
  return null;
}

// joinSections(['ab','cd'], ['ef','gh']) returns ['abef','cdgh']
export function joinSections(...sections) {
  const height = sections[0].length;
  if (sections.some((s) => s.length !== height)) throw new Error('sections must have the same height');
  return sections[0].map((_, i) => sections.map((s) => s[i]).join(''));
}
