# Desert Thief: game design (all decisions)

Every decision is made here. The model must not invent alternatives.

## Identity
- Title: **Desert Thief**. Hero: **Ali**. Boss: **the Vizier**. Setting: a desert city market.
- Inspired by Sega Genesis *Aladdin* (1993), but with **no** Disney or Sega names, art or music.

## Technology
- Plain JavaScript ES modules, HTML5 Canvas 2D, no libraries, no build step.
- Canvas: **640 × 360** internal pixels, scaled up by CSS.
- Fixed time step: **1/60 s**.
- Tests: Node's built-in runner, `npm test` = `node --test "tests/*.test.js"`.
- Hosting: Netlify serves the `public/` folder, and the build command is `npm test`.

## Controls
| Action | Keys |
|---|---|
| Move | Arrow Left / Right (or A / D) |
| Climb rope | Arrow Up / Down (or W / S) |
| Jump | Z or Space |
| Sword | X |
| Throw apple | C |
| Pause | Escape or P |
| Start / confirm | Enter |
| Mute | M |
| Reduced shake on / off | V |

## Folder layout
```
package.json  netlify.toml  CREDITS.md  README.md
scripts/serve.js            local web server (npm run serve)
public/index.html  public/style.css  public/assets/
public/src/                 all game code (one module per topic)
public/src/levels/          level data
tests/                      tests (copied from steps/NN/tests)
tests/helpers/              test helpers
```

## Modules (final)
| File | Contents |
|---|---|
| constants.js | all tuning numbers |
| math.js | clamp, approach, sign, aabbOverlap |
| loop.js | consumeTime, startLoop |
| input.js | KEYMAP, createInput, keyDown, keyUp, endFrame, isHeld, wasPressed, attachInput |
| camera.js | createCamera, updateCamera |
| level.js | SPAWN_CHARS, parseLevel, getTile, isSolid, isOneWay, isRope, isHazard, worldToTile, overlapsTile, joinSections |
| validate.js | validateLevel |
| physics.js | applyGravity, moveX, moveY |
| player.js | createPlayer, updateHorizontal, handleJump, updateClimb, updatePlayerState, updatePlayer |
| combat.js | updateAttack, getSwordHitbox, damageEnemy, damagePlayer, resolveCombat |
| projectiles.js | createProjectile, throwApple, updateProjectile |
| guard.js / thrower.js / boss.js | the enemies |
| pickups.js | createPickup, collectPickups |
| world.js | spawnPos, createWorld, updateWorld, respawnPlayer, checkDeath |
| render.js | clearScreen, drawLevel, drawPlayer, drawWorld, parallaxX, drawParallax |
| hud.js | drawHud |
| screens.js | renderGame |
| game.js | createGame, updateGame, onBlur |
| highscore.js | loadHighScore, saveHighScore |
| animation.js / assets.js / sprites.js | art |
| sfx.js | synthesized sound effects |
| screen.js | computeScale |
| touch.js | bindTouch |
| main.js | browser glue (the only file that touches window/document) |

## Level format
A level is an array of strings, all the same length, with one character per 32×32 tile.

| Char | Meaning | Char | Meaning |
|---|---|---|---|
| `.` | empty | `P` | player start |
| `#` | solid ground or wall | `G` | guard |
| `=` | one-way platform (awning): you can jump up through it | `T` | pot thrower |
| `R` | rope (climb with Up/Down) | `B` | boss |
| `^` | hot coals (hurt the player) | `a` | apple pickup |
| | | `g` | gem pickup |
| | | `h` | heart pickup |
| | | `C` | checkpoint |

Spawn characters (P G T B a g h C) become `.` in the tile grid after parsing.
Outside the level: left and right are solid walls, and above and below are empty (falling out
of the bottom kills you).

### Level design rules
- The real level is **14 rows** tall. The bottom 2 rows are ground (`#`) except at pits.
- Pits are at most **4 tiles** wide (a full jump reaches about 4.7 tiles).
- A step up is at most **3 tiles** high (a full jump reaches about 3.3 tiles). Use ropes or
  awnings to go higher.
- The player is 2 tiles tall, so leave 2 empty tiles of headroom wherever the player must walk.
- `G`, `C`, `^` and `B` must sit directly on top of a `#` or `=` tile.
- Level 1 = Street (40 wide) + Market (50) + Rooftops (50) + Boss arena (30) = 170 tiles.

## Physics and game numbers (constants.js)
| Name | Value | Meaning |
|---|---|---|
| TILE | 32 | tile size, px |
| VIEW_W, VIEW_H | 640, 360 | screen size |
| STEP | 1/60 | time step |
| GRAVITY | 1800 | px/s² |
| MAX_FALL | 900 | max fall speed |
| RUN_ACCEL / RUN_MAX / FRICTION | 2400 / 220 / 2000 | running |
| JUMP_SPEED / JUMP_CUT | 620 / 200 | jump start speed / speed after releasing jump early |
| COYOTE_TIME / JUMP_BUFFER | 0.1 / 0.1 | forgiving jump timings |
| CLIMB_SPEED | 120 | rope climbing speed |
| PLAYER_W / PLAYER_H | 20 / 40 | player size |
| MAX_HEALTH / START_APPLES / MAX_APPLES / START_LIVES | 5 / 10 / 99 / 3 | |
| ATTACK_TIME / SWORD_W / SWORD_H | 0.3 / 28 / 20 | sword |
| APPLE_SPEED / APPLE_UP / THROW_COOLDOWN / PROJECTILE_LIFE | 420 / 180 / 0.25 / 3 | apples |
| INVULN_TIME / RESPAWN_INVULN / KNOCKBACK_X / KNOCKBACK_Y | 1 / 2 / 220 / 300 | getting hurt |
| GUARD_SPEED / GUARD_CHASE_SPEED / GUARD_SIGHT / GUARD_HEALTH | 60 / 110 / 200 / 2 | guard |
| THROWER_RANGE / THROW_INTERVAL / POT_SPEED | 320 / 2 / 120 | pot thrower |
| BOSS_HEALTH / BOSS_WAKE_RANGE / BOSS_IDLE_TIME / BOSS_SHOT_INTERVAL / BOSS_SHOTS / BOSS_VULNERABLE_TIME / FIREBALL_SPEED / ARENA_OFFSET | 8 / 400 / 1.5 / 0.3 / 3 / 2 / 200 / 500 | boss |
| APPLE_PICKUP / GEM_POINTS / KILL_POINTS / THROWER_POINTS / BOSS_POINTS | 5 / 50 / 100 / 150 / 5000 | scoring |

## Object shapes
```js
// player (createPlayer)
{ type:'player', x, y, w:20, h:40, vx:0, vy:0, onGround:false, facing:1, state:'idle',
  health:5, apples:10, coyote:0, jumpBuffer:0, climbing:false, attackTimer:0, attackId:0,
  throwCooldown:0, invuln:0, alive:true }
// guard
{ type:'guard', x, y, w:24, h:40, vx:0, vy:0, onGround:false, facing:-1, health:2, alive:true,
  points:100, lastHitAttackId:0, state:'walk' }
// thrower
{ type:'thrower', x, y, w:24, h:32, facing:-1, health:1, alive:true, points:150,
  lastHitAttackId:0, cooldown:0, state:'idle' }
// boss
{ type:'boss', x, y, w:48, h:64, facing:-1, health:8, alive:true, points:5000, lastHitAttackId:0,
  state:'sleep', timer:0, shotsLeft:0, invulnerable:true }
// projectile
{ x, y, vx, vy, w:8, h:8, owner:'player'|'enemy', kind:'apple'|'pot'|'fireball', gravity:true|false,
  age:0, alive:true }
// pickup
{ type:'apple'|'gem'|'heart'|'checkpoint', x, y, w:16, h:16 (checkpoint h:32), alive:true, activated:false }
// world
{ level, player, enemies:[], projectiles:[], pickups:[], camera:{x,y}, checkpoint:{x,y},
  score:0, gems:0, lives:3, time:0, events:[], gameOver:false, won:false, bossAwake:false,
  arenaLeft:null }
// game
{ scene:'title'|'playing'|'paused'|'gameover'|'win', world, levelRows, storage, highScore }
```

## Enemies
- **Guard:** walks back and forth on its platform and turns at walls and edges. If the player is
  within 200 px horizontally and about the same height, it runs toward the player (it waits at
  edges instead of falling). It takes 2 hits. Touching it hurts.
- **Pot thrower:** sits in a window. When the player is within 320 px (and not far above), it
  throws a pot every 2 s. It takes 1 hit.
- **The Vizier (boss):** sleeps until the player is within 400 px, then loops: idle 1.5 s → cast
  3 fireballs, 0.3 s apart → **vulnerable** for 2 s (the only time it can be damaged). 8 hits.
  When it wakes, the screen locks (the player can't go back left).

## Colors (before real art)
background `#1b1035`, ground `#8b5a2b`, awning `#d9a441`, rope `#c2b280`, coals `#ff4500`,
player `#4fc3f7`, guard `#c62828`, thrower `#8e24aa`, boss `#311b92`, apple `#e53935`,
gem `#00e5ff`, heart `#ff80ab`, checkpoint `#ffd700`, projectiles `#ffffff`.
