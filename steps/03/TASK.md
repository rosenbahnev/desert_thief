# Step 03: HTML page and first drawing

**Goal:** A web page with a 640×360 canvas, and a script that draws on it.

**Edit:** `public/index.html`, `public/style.css`, `public/src/main.js`

## Instructions
1. `public/index.html`: a normal HTML5 page (`<!DOCTYPE html>`, `<meta charset="utf-8">`,
   `<meta name="viewport" content="width=device-width, initial-scale=1">`).
   It must contain these exact pieces:
   - `<title>Desert Thief</title>`
   - `<link rel="stylesheet" href="style.css">`
   - `<canvas id="game" width="640" height="360"></canvas>`
   - `<script type="module" src="src/main.js"></script>` (at the end of `<body>`)
2. `public/style.css`:
   - `html, body`: margin 0, height 100%, background `#000`.
   - `body`: `display: flex; align-items: center; justify-content: center;`
   - `canvas`: `image-rendering: pixelated; display: block;`
3. `public/src/main.js`:
   - Get the canvas with `document.getElementById('game')` and its 2D context.
   - Fill the whole canvas with `#1b1035`.
   - Draw the text `Desert Thief` in white, `24px monospace`, at (20, 40).

## Check
`npm test` passes.

## Manual check
Run `npm run serve`, open http://localhost:8080 and look for a dark purple rectangle with the title text.

## Done
Tick step 03 in STATUS.md and commit: `Step 03: HTML page and first drawing`.
