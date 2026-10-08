# Step 02: Local dev server

**Goal:** A tiny web server with no dependencies. `npm run serve` serves the `public/` folder at http://localhost:8080.
Browsers can't load ES modules from `file://`, so a server is needed.

**Edit:** `scripts/serve.js`

## Instructions
Create `scripts/serve.js` with exactly this code:
```js
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.svg': 'image/svg+xml',
};

export function contentType(file) {
  return TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
}

export function safePath(root, urlPath) {
  let p;
  try { p = decodeURIComponent(urlPath.split('?')[0]); } catch { return null; }
  if (p.endsWith('/')) p += 'index.html';
  const full = path.resolve(root, '.' + p);
  return full === root || full.startsWith(root + path.sep) ? full : null;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = path.resolve('public');
  http.createServer((req, res) => {
    const file = safePath(root, req.url);
    if (!file || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType(file), 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  }).listen(8080, () => console.log('Game running at http://localhost:8080'));
}
```

## Check
`npm test` passes.

## Done
Tick step 02 in STATUS.md and commit: `Step 02: Local dev server`.
