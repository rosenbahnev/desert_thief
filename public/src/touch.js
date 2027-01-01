import { keyDown, keyUp } from './input.js';

// Every element with a data-code attribute acts like that keyboard key.
export function bindTouch(root, input) {
  for (const btn of root.querySelectorAll('[data-code]')) {
    const code = btn.dataset.code;
    const down = (e) => { e.preventDefault(); keyDown(input, code); };
    const up = (e) => { e.preventDefault(); keyUp(input, code); };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  }
}
