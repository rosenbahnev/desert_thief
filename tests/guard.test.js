import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DT, frames, near } from './helpers/util.js';
import { parseLevel } from '../public/src/level.js';
import { createGuard, updateGuard } from '../public/src/guard.js';

const ROWS = ['............', '............', '............', '...######...', '............', '............'];
const far = { x: 9999, y: 9999, w: 20, h: 40 };

test('patrols without falling off', () => {
  const world = { level: parseLevel(ROWS), player: far, projectiles: [] };
  const g = createGuard(128, 56);
  let minX = g.x, maxX = g.x, turns = 0, f = g.facing;
  frames(600, () => {
    updateGuard(g, world, DT);
    minX = Math.min(minX, g.x);
    maxX = Math.max(maxX, g.x);
    if (g.facing !== f) { turns++; f = g.facing; }
  });
  assert.ok(minX >= 94, 'minX ' + minX);
  assert.ok(maxX <= 266, 'maxX ' + maxX);
  assert.equal(g.y, 56);
  assert.ok(turns >= 2);
});
