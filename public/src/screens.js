import { VIEW_W, VIEW_H } from './constants.js';
import { clearScreen, drawWorld } from './render.js';

function center(ctx, text, y, size) {
  ctx.font = `${size}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(text, VIEW_W / 2, y);
}

function overlay(ctx) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#ffffff';
}

const shakeText = (game) => `V reduced shake: ${game.reducedShake ? 'ON' : 'OFF'}`;

export function renderGame(ctx, game, assets = {}) {
  if (game.scene === 'title') {
    clearScreen(ctx);
    ctx.fillStyle = '#ffd700';
    center(ctx, 'DESERT THIEF', 120, 40);
    ctx.fillStyle = '#ffffff';
    center(ctx, 'PRESS ENTER', 200, 24);
    center(ctx, `HIGH SCORE: ${game.highScore}`, 240, 16);
    center(ctx, 'Arrows move - Z jump - X sword - C apple - Esc pause', 320, 12);
    center(ctx, shakeText(game), 340, 12);
  } else {
    drawWorld(ctx, game.world, assets, game.feel, game.reducedShake);
    if (game.scene === 'paused') {
      overlay(ctx);
      center(ctx, 'PAUSED', 180, 32);
      center(ctx, shakeText(game), 220, 12);
    } else if (game.scene === 'gameover') {
      overlay(ctx);
      center(ctx, 'GAME OVER', 160, 40);
      center(ctx, `SCORE: ${game.world.score}`, 210, 16);
      center(ctx, 'PRESS ENTER', 250, 16);
    } else if (game.scene === 'win') {
      overlay(ctx);
      center(ctx, 'YOU WIN', 160, 40);
      center(ctx, `SCORE: ${game.world.score}`, 210, 16);
      center(ctx, 'PRESS ENTER', 250, 16);
    }
  }
  ctx.textAlign = 'left';
}
