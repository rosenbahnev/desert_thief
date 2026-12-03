import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

test('index.html has canvas, script and title', () => {
  assert.match(html, /<canvas id="game" width="640" height="360"><\/canvas>/);
  assert.match(html, /<script type="module" src="src\/main.js"><\/script>/);
  assert.match(html, /<title>[^<]+<\/title>/);
});
