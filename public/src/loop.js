import { STEP } from './constants.js';

export function consumeTime(acc, dt, step, maxSteps = 5) {
  dt = Math.min(dt, 0.25);
  acc += dt;
  let steps = Math.floor(acc / step);
  if (steps > maxSteps) { steps = maxSteps; acc = 0; }
  else { acc -= steps * step; }
  return { steps, acc };
}

export function startLoop(update, render) {
  let last = performance.now();
  let acc = 0;
  function frame(now) {
    const r = consumeTime(acc, (now - last) / 1000, STEP);
    acc = r.acc;
    last = now;
    for (let i = 0; i < r.steps; i++) update(STEP);
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
