import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import path from 'node:path';
import { contentType, safePath } from '../scripts/serve.js';

test('content types', () => {
  assert.equal(contentType('index.html'), 'text/html');
  assert.equal(contentType('a/b/main.js'), 'text/javascript');
  assert.equal(contentType('x.PNG'), 'image/png');
  assert.equal(contentType('x.unknown'), 'application/octet-stream');
});

test('safePath blocks escaping the root', () => {
  const root = path.resolve('public');
  assert.equal(safePath(root, '/'), path.join(root, 'index.html'));
  assert.equal(safePath(root, '/src/main.js?v=1'), path.join(root, 'src', 'main.js'));
  assert.equal(safePath(root, '/../package.json'), null);
});
