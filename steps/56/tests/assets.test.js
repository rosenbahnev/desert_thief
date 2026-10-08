import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { loadImages } from '../public/src/assets.js';

class FakeImage {
  set src(v) {
    this._src = v;
    setTimeout(() => (v.includes('missing') ? this.onerror() : this.onload()), 0);
  }
  get src() { return this._src; }
}

test('loads good images, nulls missing ones', async () => {
  const imgs = await loadImages({ a: 'ok.png', b: 'missing.png' }, FakeImage);
  assert.ok(imgs.a instanceof FakeImage);
  assert.equal(imgs.b, null);
});
