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
}
