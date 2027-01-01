// name -> path relative to public/.
export const ASSET_MANIFEST = {
  player: 'assets/player.png',
  guard: 'assets/guard.png',
  thrower: 'assets/thrower.png',
  boss: 'assets/boss.png',
  tiles: 'assets/tiles.png',
  coals: 'assets/coals.png',
  pickups: 'assets/pickups.png',
  bg: 'assets/bg.png',
  apple: 'assets/apple_regular_60x60px.png',
};

// Resolves to { name: image } with null for images that failed to load. Never rejects.
// ImageCtor is window.Image in the browser (tests pass a fake).
export function loadImages(manifest, ImageCtor) {
  const jobs = Object.entries(manifest).map(([name, src]) => new Promise((resolve) => {
    const img = new ImageCtor();
    img.onload = () => resolve([name, img]);
    img.onerror = () => resolve([name, null]);
    img.src = src;
  }));
  return Promise.all(jobs).then((pairs) => Object.fromEntries(pairs));
}
