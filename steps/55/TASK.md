# Step 55: Animation math

**Goal:** Pick which frame of an animation to show at a given time.

**Edit:** `public/src/animation.js`

## Instructions
Create `public/src/animation.js`:
```js
export function getFrameIndex(frameCount, fps, time, loop = true) {
  const i = Math.floor(time * fps);
  return loop ? i % frameCount : Math.min(i, frameCount - 1);
}

// Position of frame number `index` in a sprite sheet with `columns` frames per row.
export function frameRect(index, fw, fh, columns) {
  return { sx: (index % columns) * fw, sy: Math.floor(index / columns) * fh };
}
```

## Check
`npm test` passes.

## Done
Tick step 55 in STATUS.md and commit: `Step 55: Animation math`.
