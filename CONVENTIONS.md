# Rules for the model

- Plain JavaScript ES modules. No libraries, no npm packages, no TypeScript, no build step.
- Use named exports: `export function name() {}` or `export const NAME = ...`. No default exports.
- Do not use classes unless the task says so. Game objects are plain objects such as `{ x, y, w, h }`.
  Functions change these objects in place.
- Every number that exists in `public/src/constants.js` must be imported from there. Never re-type it.
- Files in `public/src/` must NOT use `window`, `document`, `Image`, `Audio`, `localStorage` or
  `requestAnimationFrame` at the top level of the file. Only `public/src/main.js` may touch the browser.
  (A function may use browser objects inside its body, or receive them as parameters.)
- Imports between game files use relative paths with the `.js` ending, for example
  `import { TILE } from './constants.js';`
- Never edit, delete or rename files in `tests/`.
- Only create or change the files listed under **Edit:** in the task.
- When you edit an existing file, keep every existing export working. Only add or change what the
  task asks for.
- Units: positions in pixels, time in seconds, speeds in pixels per second. x grows to the right,
  y grows DOWN. A rectangle `{ x, y, w, h }` has its top-left corner at `(x, y)`.
- Follow the task exactly. Do not add extra features, logging or comments about other steps.
- When you are finished, `npm test` must pass: the new tests AND all older tests.
- Reply with the COMPLETE content of every file you create or change. Do not answer with fragments
  like "... rest unchanged ...".
