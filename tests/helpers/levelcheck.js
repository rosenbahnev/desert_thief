// Helpers for checking level sections in tests.
export const count = (rows, ch) => rows.join('').split(ch).length - 1;

// Widest run of non-'#' characters in the bottom row (a pit).
export function maxPitWidth(rows) {
  return Math.max(0, ...rows[rows.length - 1].split('#').map(s => s.length));
}

// Every ch must have '#' or '=' directly below it.
export function allOnGround(rows, ch) {
  for (let ty = 0; ty < rows.length - 1; ty++) {
    for (let tx = 0; tx < rows[ty].length; tx++) {
      if (rows[ty][tx] === ch && !'#='.includes(rows[ty + 1][tx])) return false;
    }
  }
  return true;
}

export function checkSection(assert, rows, width) {
  assert.equal(rows.length, 14, 'a section has 14 rows');
  rows.forEach((r, i) => assert.equal(r.length, width, `row ${i} length`));
  const bottom = rows[13];
  assert.equal(bottom[0], '#', 'bottom row starts with #');
  assert.equal(bottom[width - 1], '#', 'bottom row ends with #');
  assert.ok(maxPitWidth(rows) <= 4, 'pit too wide');
  for (const ch of 'GC^B') assert.ok(allOnGround(rows, ch), ch + ' must stand on ground');
}
