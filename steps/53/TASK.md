# Step 53: Section 4, the Boss arena

**Goal:** A flat arena with two awnings for dodging fireballs, a heart and the Vizier. The right
edge is a wall.

**Edit:** `public/src/levels/section4.js`

## Instructions
Create `public/src/levels/section4.js` with exactly this content (30 wide, 14 rows):
```js
const E = '.'.repeat(29) + '#';
export const SECTION4 = [
  E, E, E, E, E, E, E, E, E, //                                                rows 0-8
  '........' + '====' + '.....' + '====' + '........' + '#', //                  9
  E, //                                                                          10
  '..h' + '.'.repeat(22) + 'B' + '...' + '#', //                                 11
  '#'.repeat(30), //                                                             12
  '#'.repeat(30), //                                                             13
];
```

## Check
`npm test` passes.

## Done
Tick step 53 in STATUS.md and commit: `Step 53: Section 4`.
