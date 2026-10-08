# Step 50: Section 1, the Street

**Goal:** The first part of level 1, where the player starts: two guards, gems, a crate stack,
a floating platform and a small pit.

**Edit:** `public/src/levels/section1.js`

## Instructions
Create `public/src/levels/section1.js` with exactly this content. Each row is four 10-character
blocks (40 wide) and there are 14 rows. Row numbers are in the comments.
```js
const E = '.'.repeat(40);
export const SECTION1 = [
  E, E, E, E, E, E, E, //                                              rows 0-6
  '..........' + '..........' + 'gg........' + '..........', //      7
  '..........' + '.........#' + '###.......' + '..........', //      8
  '..........' + '.....g....' + '.......g..' + '..........', //      9
  '..........' + '.....##...' + '..........' + '..........', //     10
  '..P..a..gg' + '.Ga..##...' + '..........' + 'a...G..g..', //     11
  '##########' + '##########' + '######...#' + '##########', //     12
  '##########' + '##########' + '######...#' + '##########', //     13
];
```

## Check
`npm test` passes.

## Manual check
In `public/src/main.js`, temporarily change the level: add
`import { SECTION1 } from './levels/section1.js';` and use
`createGame({ levelRows: SECTION1, storage })`. The game needs a boss (`B`) to be valid, but
`createWorld` works without one, so you can play the section. Check that you can reach every gem.
Change `main.js` back afterwards (or leave it; step 54 replaces the level).

## Done
Tick step 50 in STATUS.md and commit: `Step 50: Section 1`.
