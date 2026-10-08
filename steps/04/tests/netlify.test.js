import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { readFileSync } from 'node:fs';

const toml = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');

test('netlify config', () => {
  assert.match(toml, /publish\s*=\s*"public"/);
  assert.match(toml, /command\s*=\s*"npm test"/);
  assert.match(toml, /NODE_VERSION\s*=\s*"22"/);
});
