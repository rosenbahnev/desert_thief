export const KEYMAP = {
  left: ['ArrowLeft', 'KeyA'], right: ['ArrowRight', 'KeyD'],
  up: ['ArrowUp', 'KeyW'], down: ['ArrowDown', 'KeyS'],
  jump: ['KeyZ', 'Space'], attack: ['KeyX'], throw: ['KeyC'],
  pause: ['Escape', 'KeyP'], start: ['Enter'], mute: ['KeyM'],
  shake: ['KeyV'],
};

const ALL_CODES = new Set(Object.values(KEYMAP).flat());

export function createInput() {
  return { held: new Set(), pressed: new Set() };
}

export function keyDown(input, code) {
  if (!input.held.has(code)) input.pressed.add(code);
  input.held.add(code);
}

export function keyUp(input, code) {
  input.held.delete(code);
}

export function endFrame(input) {
  input.pressed.clear();
}

export function isHeld(input, action) {
  const codes = KEYMAP[action];
  return codes ? codes.some((c) => input.held.has(c)) : false;
}

export function wasPressed(input, action) {
  const codes = KEYMAP[action];
  return codes ? codes.some((c) => input.pressed.has(c)) : false;
}

export function attachInput(input, target) {
  target.addEventListener('keydown', (e) => {
    if (ALL_CODES.has(e.code)) e.preventDefault();
    keyDown(input, e.code);
  });
  target.addEventListener('keyup', (e) => {
    if (ALL_CODES.has(e.code)) e.preventDefault();
    keyUp(input, e.code);
  });
  target.addEventListener('blur', () => {
    input.held.clear();
  });
}
