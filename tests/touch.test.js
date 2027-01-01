import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { readFileSync } from 'node:fs';
import { bindTouch } from '../public/src/touch.js';
import { createInput, isHeld } from '../public/src/input.js';

test('buttons exist in the HTML', () => {
  const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
  for (const c of ['ArrowLeft', 'ArrowRight', 'KeyZ', 'KeyX', 'KeyC', 'Enter']) {
    assert.ok(html.includes(`data-code="${c}"`), c);
  }
});

test('pointer events press and release keys', () => {
  const handlers = {};
  const btn = { dataset: { code: 'ArrowLeft' }, addEventListener(t, fn) { handlers[t] = fn; } };
  const root = { querySelectorAll: () => [btn] };
  const inp = createInput();
  bindTouch(root, inp);
  handlers.pointerdown({ preventDefault() {} });
  assert.equal(isHeld(inp, 'left'), true);
  handlers.pointerup({ preventDefault() {} });
  assert.equal(isHeld(inp, 'left'), false);
});
