# Credits

The original packs go in `art-src/`; `scripts/build-sprites.py` cuts, resizes and combines
them into the sheets in `public/assets/`. `scripts/build-tiles.py` builds `tiles.png` from the
desert pack in `art-src/desert-pack/`. `scripts/build-bg.py` draws `bg.png` and
`scripts/build-coals.py` draws `coals.png` and `scripts/build-pickups.py` draws `pickups.png`.

## Art
- `player.png`: the thief, `art-src/thief.png`, made for this project with Claude (AI-generated).
  Idle, run, jump and attack, scaled down and outlined.
- `guard.png`: **Goblin Tinkerer** from "Character Sprites, 8 Directions" by Grab3D
  (https://grab3d.com), CC0 1.0. Side view, walk and run. AI-assisted (see the pack's LICENSE.txt).
- `thrower.png`: **Orc Steppe Rider** from "Character Sprites, 8 Directions" by Grab3D
  (https://grab3d.com), CC0 1.0. Side view, idle and walk. AI-assisted (see the pack's LICENSE.txt).
- `boss.png`: **Boss: Demon Slime** by chierit (https://chierit.itch.io/boss-demon-slime),
  CC BY 4.0. Free version (`demon_slime_FREE_v1.0`): idle, cleave and take-hit, scaled down,
  mirrored to face right and given an outline and glow. The original pack is not kept in git
  (put it in `art-src/boss-demon/` to rebuild).
- `tiles.png`: ground and awning tiles from **2D Platformer Desert Pack** by Tio Aimar
  (ricardojlsimoes.wixsite.com/home, via opengameart.org), CC0 1.0. Cut from the pack's
  preview sheet and scaled to 32x32. The rope tile is a drawn placeholder made for this
  project, to be replaced with real art. (The static hot-coals tile there is only a fallback.)
- `coals.png` (animated hot coals): drawn from code by `scripts/build-coals.py`, made for this
  project.
- `pickups.png` (animated gem, heart and checkpoint brazier): drawn from code by
  `scripts/build-pickups.py`, made for this project.

- `bg.png` (desert city at dusk): drawn from code by `scripts/build-bg.py`, made for this
  project.
- `apple_regular_60x60px.png` (apple pickup and thrown apple): **apple sprites** by elenetari
  (https://elenetari.itch.io/apple-sprites). Used unchanged.

## License
- guard and thrower art: CC0 1.0 Universal (public domain),
  https://creativecommons.org/publicdomain/zero/1.0/
- desert tiles: CC0 1.0 Universal (public domain).
- boss art: Creative Commons Attribution 4.0 International (CC BY 4.0),
  https://creativecommons.org/licenses/by/4.0/ - credit: "Boss: Demon Slime" by chierit.
- background, animated coals and pickups: made for this project.
- player (thief) art: made for this project.
- apple: the author's terms: "You can freely use these assets for personal and commercial use."
  and "Do not resell or redistribute assets individually." No named licence.
- Game code: written for this project.
