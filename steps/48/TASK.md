# Step 48: Level validator

**Goal:** A function that finds mistakes in level data.

**Edit:** `public/src/validate.js`

## Instructions
Create `public/src/validate.js`:
```js
const ALLOWED = '.#=R^PGTaghCB';

// Returns a list of error messages. An empty list means the level is OK.
export function validateLevel(rows) {
  const errors = [];
  if (rows.length < 12) errors.push('level must be at least 12 rows');
  if (rows.some((r) => r.length !== rows[0].length)) errors.push('uneven rows');
  let players = 0;
  let bosses = 0;
  rows.forEach((row, ty) => {
    [...row].forEach((ch, tx) => {
      if (!ALLOWED.includes(ch)) errors.push(`unknown char ${ch} at ${tx},${ty}`);
      if (ch === 'P') {
        players++;
        const below = rows[ty + 1] ? rows[ty + 1][tx] : undefined;
        if (below !== '#' && below !== '=') errors.push('P must stand on ground');
      }
      if (ch === 'B') bosses++;
    });
  });
  if (players !== 1) errors.push('need exactly one P');
  if (bosses !== 1) errors.push('need exactly one B');
  return errors;
}
```

## Check
`npm test` passes.

## Done
Tick step 48 in STATUS.md and commit: `Step 48: Level validator`.
