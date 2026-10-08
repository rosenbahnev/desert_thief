# Step 51: Section 2, the Market

**Goal:** Awnings to jump across, a tall rope up to a high ledge, three guards and a checkpoint.

**Edit:** `public/src/levels/section2.js`

## Instructions
Create `public/src/levels/section2.js` with exactly this content (five 10-character blocks = 50 wide, 14 rows):
```js
const E = '.'.repeat(50);
export const SECTION2 = [
  E, E, E, E, //                                                                rows 0-3
  '..........' + '..........' + '....R..gGg' + '.h........' + '..........', //   4
  '..........' + '......gg..' + '....R#####' + '###.......' + '..........', //   5
  '..........' + '.....====.' + '....R.....' + '..........' + '..........', //   6
  '..........' + 'g.........' + '....R.....' + '..........' + '..........', //   7
  '.........=' + '===.......' + '....R.....' + '.........g' + '..........', //   8
  '....g.....' + '..........' + '....R.....' + '........==' + '==........', //   9
  '...====...' + '..........' + '....R.....' + '..........' + '..........', //  10
  '..........' + '..G.......' + '....R.....' + '......C...' + '....G.....', //  11
  '#'.repeat(50), //                                                             12
  '#'.repeat(50), //                                                             13
];
```

## Check
`npm test` passes.

## Manual check
Temporarily play `joinSections(SECTION1, SECTION2)` (import `joinSections` from `./level.js`).
Climb the rope to the high ledge, jump up the awnings, and touch the checkpoint.

## Done
Tick step 51 in STATUS.md and commit: `Step 51: Section 2`.
