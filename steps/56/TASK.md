# Step 56: Image loader

**Goal:** Load images, and keep going if one is missing.

**Edit:** `public/src/assets.js`

## Instructions
Create `public/src/assets.js`:
```js
// name -> path relative to public/. Filled in step 58.
export const ASSET_MANIFEST = {};

// Resolves to { name: image } with null for images that failed to load. Never rejects.
// ImageCtor is window.Image in the browser (tests pass a fake).
export function loadImages(manifest, ImageCtor) {
  const jobs = Object.entries(manifest).map(([name, src]) => new Promise((resolve) => {
    const img = new ImageCtor();
    img.onload = () => resolve([name, img]);
    img.onerror = () => resolve([name, null]);
    img.src = src;
  }));
  return Promise.all(jobs).then((pairs) => Object.fromEntries(pairs));
}
```

## Check
`npm test` passes.

## Done
Tick step 56 in STATUS.md and commit: `Step 56: Image loader`.
