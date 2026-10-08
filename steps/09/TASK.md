# Step 09: Fake canvas for tests, and clearScreen

**Goal:** Start the drawing module. (Tests use a fake canvas context, `tests/helpers/fakeCtx.js`,
which records every call. The start script copies it in.)

**Edit:** `public/src/render.js`
**Read:** `public/src/constants.js`

## Instructions
Create `public/src/render.js` with:
```js
import { VIEW_W, VIEW_H } from './constants.js';

export function clearScreen(ctx) {
  ctx.fillStyle = '#1b1035';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}
```

## Check
`npm test` passes.

## Done
Tick step 09 in STATUS.md and commit: `Step 09: clearScreen`.
