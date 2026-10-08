# Step 01: Package and test runner

**Goal:** Create `package.json` so that `npm test` runs the tests in `tests/`.

**Edit:** `package.json`

## Instructions
Create `package.json` with exactly this content:
```json
{
  "name": "desert-thief",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test \"tests/*.test.js\"",
    "serve": "node scripts/serve.js"
  }
}
```
- `"type": "module"` makes every `.js` file an ES module (`import`/`export`).
- The test pattern `tests/*.test.js` is quoted so it works on both Windows and Linux (Netlify).
- `scripts/serve.js` is created in step 02. `npm run serve` won't work until then, which is fine.

The test helper `tests/helpers/util.js` and the test `tests/sanity.test.js` are copied in
by the start script. Do not change them.

## Check
`npm test` shows 1 passing test.

## Done
Tick step 01 in STATUS.md and commit: `Step 01: Package and test runner`.
