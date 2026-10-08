# Step 17: Gravity

**Goal:** Start the physics module with gravity.

**Edit:** `public/src/physics.js`
**Read:** `public/src/constants.js`

## Instructions
Create `public/src/physics.js`:
```js
import { GRAVITY, MAX_FALL } from './constants.js';

export function applyGravity(body, dt) {
  body.vy = Math.min(body.vy + GRAVITY * dt, MAX_FALL);
}
```

## Check
`npm test` passes.

## Done
Tick step 17 in STATUS.md and commit: `Step 17: Gravity`.
