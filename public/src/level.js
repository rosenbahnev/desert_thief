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
