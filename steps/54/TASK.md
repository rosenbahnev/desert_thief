# Step 54: Assemble level 1

**Goal:** Join the four sections into level 1 and play it.

**Edit:** `public/src/levels/level1.js`, `public/src/main.js`

## Instructions
1. Create `public/src/levels/level1.js`:
   ```js
   import { joinSections } from '../level.js';
   import { SECTION1 } from './section1.js';
   import { SECTION2 } from './section2.js';
   import { SECTION3 } from './section3.js';
   import { SECTION4 } from './section4.js';

   export const LEVEL1 = joinSections(SECTION1, SECTION2, SECTION3, SECTION4);
   ```
2. In `public/src/main.js`, replace the `TEST_LEVEL` import with
   `import { LEVEL1 } from './levels/level1.js';` and use `levelRows: LEVEL1`.
   (Keep `test-level.js`: tests still use it.)

## Check
`npm test` passes.

## Manual check
Play the whole level, from the start to beating the boss. If something feels wrong, tune the
numbers in `constants.js`. Some tests assume the current values, so after a deliberate change,
re-run `npm test` and adjust only the tests that check that exact number.

## Done
Tick step 54 in STATUS.md and commit: `Step 54: Level 1`. Then `git push` to deploy.
