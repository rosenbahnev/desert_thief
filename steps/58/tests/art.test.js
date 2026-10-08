import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { existsSync, readFileSync } from 'node:fs';
import { ASSET_MANIFEST } from '../public/src/assets.js';

test('every manifest file exists and is credited', () => {
  const credits = readFileSync(new URL('../CREDITS.md', import.meta.url), 'utf8');
  assert.ok(Object.keys(ASSET_MANIFEST).length >= 3);
  for (const path of Object.values(ASSET_MANIFEST)) {
    assert.ok(existsSync(new URL('../public/' + path, import.meta.url)), path);
    assert.ok(credits.includes(path.split('/').pop()), 'credit ' + path);
  }
  assert.match(credits, /License/i);
});
