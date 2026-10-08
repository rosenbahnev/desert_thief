# Step 49: Joining level sections

**Goal:** Build the big level from smaller sections placed side by side.

**Edit:** `public/src/level.js`

## Instructions
Add to `public/src/level.js` (keep everything else):
```js
// joinSections(['ab','cd'], ['ef','gh']) returns ['abef','cdgh']
export function joinSections(...sections) {
  const height = sections[0].length;
  if (sections.some((s) => s.length !== height)) throw new Error('sections must have the same height');
  return sections[0].map((_, i) => sections.map((s) => s[i]).join(''));
}
```
The start script also copies `tests/helpers/levelcheck.js`, a test helper used by the next steps.

## Check
`npm test` passes.

## Done
Tick step 49 in STATUS.md and commit: `Step 49: joinSections`.
