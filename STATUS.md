# Build status

Tick a step (`[x]`) when `npm test` passes and the manual check (if any) looks right.
Start a step with `node scripts/start-step.mjs <number>`.

## Phase 0: Setup
- [x] 01 Package and test runner
- [x] 02 Local dev server
- [x] 03 HTML page and first drawing
- [x] 04 Netlify config and first deploy (HUMAN deploy)

## Phase 1: Engine core
- [x] 05 Constants
- [x] 06 Math helpers
- [x] 07 Fixed-timestep game loop
- [x] 08 Keyboard input
- [x] 09 Fake canvas and clearScreen
- [x] 10 Camera

## Phase 2: Levels
- [x] 11 Parse a level
- [x] 12 Tile queries
- [x] 13 Draw the level
- [x] 14 Test level on screen

## Phase 3: Player
- [x] 15 Create the player
- [x] 16 Run left and right
- [x] 17 Gravity
- [x] 18 Wall collision (moveX)
- [x] 19 Floor and ceiling collision (moveY)
- [x] 20 Basic jump
- [x] 21 updatePlayer
- [x] 22 Variable jump height
- [x] 23 Coyote time and jump buffer
- [x] 24 Player state
- [x] 25 One-way platforms
- [x] 26 Climbing ropes
- [x] 27 Draw the player, make it playable

## Phase 4: Attacks
- [x] 28 Sword swing
- [x] 29 Throwing apples
- [x] 30 Projectile flight

## Phase 5: World and enemies
- [x] 31 The world object
- [x] 32 Draw the world
- [x] 33 Guard patrol
- [x] 34 Guards spawn and chase
- [x] 35 Hitting enemies
- [x] 36 The player gets hurt
- [x] 37 Hot coals
- [x] 38 Pot thrower

## Phase 6: Pickups, lives, HUD
- [x] 39 Pickups and checkpoints
- [x] 40 Death, lives, respawn
- [x] 41 HUD

## Phase 7: Boss
- [x] 42 Boss state machine
- [x] 43 Beating the boss wins
- [x] 44 Arena lock and boss bar

## Phase 8: Game flow
- [x] 45 High score storage
- [x] 46 Scenes
- [x] 47 Screens and final main.js

## Phase 9: The real level
- [x] 48 Level validator
- [x] 49 Joining level sections
- [x] 50 Section 1: Street
- [x] 51 Section 2: Market
- [x] 52 Section 3: Rooftops
- [x] 53 Section 4: Boss arena
- [x] 54 Assemble level 1

## Phase 10: Art
- [x] 55 Animation math
- [x] 56 Image loader
- [x] 57 Sprite drawing with fallback
- [x] 58 Add free art (HUMAN downloads art) - player, guard, thrower, boss done; tiles and bg added in step 59
- [x] 59 Tileset and parallax (rope and hot coals are placeholders)

## Phase 11: Sound
- [ ] 60 Sound effect synth
- [ ] 61 Game events trigger sounds

## Phase 12: Polish and ship
- [ ] 62 Scale canvas to window
- [ ] 63 Auto-pause on blur
- [ ] 64 Touch controls (optional)
- [ ] 65 Ship it
