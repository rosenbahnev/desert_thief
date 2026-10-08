# Step 52: Section 3, the Rooftops

**Goal:** Jump from roof to roof past pot throwers, guards and hot coals.

**Edit:** `public/src/levels/section3.js`

## Instructions
Create `public/src/levels/section3.js` with exactly this content (50 wide, 14 rows):
```js
const E = '.'.repeat(50);
export const SECTION3 = [
  E, E, E, E, E, E, //                                                          rows 0-5
  '..........' + '..........' + '....g...G.' + 'g.T...g...' + '..........', //   6
  '..........' + '......gg.a' + '.T....####' + '####......' + '..........', //   7
  '..........' + '...g.#####' + '###...####' + '####......' + 'ga.T......', //   8
  '.....gg.G.' + '.....#####' + '###...####' + '####....##' + '#####.....', //   9
  '....######' + '##...#####' + '###.#.####' + '####....##' + '#####.....', //  10
  '.a..######' + '##.^.#####' + '###.#.####' + '####.^^###' + '#####..C..', //  11
  '#'.repeat(50), //                                                             12
  '#'.repeat(50), //                                                             13
];
```

## Check
`npm test` passes.

## Manual check
Temporarily play `joinSections(SECTION1, SECTION2, SECTION3)`. Cross all the rooftops. If you
fall into a gap you must be able to climb out.

## Done
Tick step 52 in STATUS.md and commit: `Step 52: Section 3`.
