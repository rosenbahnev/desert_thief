# Step 07: Fixed-timestep game loop

**Goal:** The game logic always advances in steps of exactly 1/60 s, however fast the screen refreshes.

**Edit:** `public/src/loop.js`
**Read:** `public/src/constants.js`

## Instructions
Create `public/src/loop.js`:

1. `export function consumeTime(acc, dt, step, maxSteps = 5)` returns `{ steps, acc }`:
   ```js
   dt = Math.min(dt, 0.25);
   acc += dt;
   let steps = Math.floor(acc / step);
   if (steps > maxSteps) { steps = maxSteps; acc = 0; }
   else { acc -= steps * step; }
   return { steps, acc };
   ```
2. `export function startLoop(update, render)`. Import `STEP` from `./constants.js`.
   Browser globals are used **only inside** this function:
   ```js
   let last = performance.now();
   let acc = 0;
   function frame(now) {
     const r = consumeTime(acc, (now - last) / 1000, STEP);
     acc = r.acc;
     last = now;
     for (let i = 0; i < r.steps; i++) update(STEP);
     render();
     requestAnimationFrame(frame);
   }
   requestAnimationFrame(frame);
   ```

## Check
`npm test` passes.

## Done
Tick step 07 in STATUS.md and commit: `Step 07: Game loop`.
