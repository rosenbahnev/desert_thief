import { BOSS_HEALTH } from './constants.js';

export function drawHud(ctx, world) {
  const p = world.player;
  ctx.fillStyle = '#ff80ab';
  for (let i = 0; i < p.health; i++) ctx.fillRect(10 + i * 16, 10, 12, 12);
  ctx.fillStyle = '#ffffff';
  ctx.font = '16px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`Apples: ${p.apples}`, 10, 42);
  ctx.fillText(`Gems: ${world.gems}`, 140, 42);
  ctx.fillText(`Score: ${world.score}`, 440, 22);
  ctx.fillText(`Lives: ${world.lives}`, 540, 42);
  // (step 44) boss health bar
  const boss = world.enemies.find((e) => e.type === 'boss');
  if (world.bossAwake && boss) {
    ctx.fillStyle = '#ffffff';
    ctx.fillText('VIZIER', 200, 345);
    // the bar turns yellow while the boss can be hurt
    ctx.fillStyle = boss.invulnerable ? '#b71c1c' : '#ffeb3b';
    ctx.fillRect(270, 334, (200 * boss.health) / BOSS_HEALTH, 10);
    if (!boss.invulnerable) ctx.fillText('STRIKE!', 480, 345);
  }
}
