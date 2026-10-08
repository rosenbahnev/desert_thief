# Step 10: Camera

**Goal:** A camera that follows a target and never shows anything outside the level.

**Edit:** `public/src/camera.js`
**Read:** `public/src/constants.js`, `public/src/math.js`

## Instructions
Create `public/src/camera.js`:
- `createCamera()` returns `{ x: 0, y: 0 }`.
- `updateCamera(cam, target, levelW, levelH, minX = 0)`:
  - `target` is a rectangle `{ x, y, w, h }`. `levelW` and `levelH` are the level size in pixels.
  - `cam.x = Math.round(clamp(target.x + target.w / 2 - VIEW_W / 2, minX, Math.max(minX, levelW - VIEW_W)))`
  - `cam.y = Math.round(clamp(target.y + target.h / 2 - VIEW_H / 2, 0, Math.max(0, levelH - VIEW_H)))`
  - `minX` is used later, to lock the camera in the boss arena.

## Check
`npm test` passes.

## Done
Tick step 10 in STATUS.md and commit: `Step 10: Camera`.
