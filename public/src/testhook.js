const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

// Only on a local dev server, and only when the URL has ?test
export function isTestMode(location) {
  return LOCAL_HOSTS.includes(location.hostname) && new URLSearchParams(location.search).has('test');
}

// A flat copy of the state, so tests can read the game but not change it.
export function readState(game) {
  const w = game.world;
  return {
    scene: game.scene,
    score: w ? w.score : null,
    lives: w ? w.lives : null,
    health: w ? w.player.health : null,
    playerX: w ? w.player.x : null,
    playerY: w ? w.player.y : null,
  };
}

// Adds target.render_game_to_text() (read by web-game-playtest) in test mode.
// Returns true if it was added.
export function installTestHook(target, location, game) {
  if (!isTestMode(location)) return false;
  target.render_game_to_text = () => JSON.stringify(readState(game));
  return true;
}
