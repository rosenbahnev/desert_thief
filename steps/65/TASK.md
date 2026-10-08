# Step 65: Ship it

**Goal:** Cache headers, a README and the final check of the live game.

**Edit:** `netlify.toml`, `README.md`

## Instructions
1. Replace `netlify.toml` with:
   ```toml
   [build]
     publish = "public"
     command = "npm test"

   [build.environment]
     NODE_VERSION = "22"

   [[headers]]
     for = "/assets/*"
     [headers.values]
       Cache-Control = "public, max-age=604800"

   [[headers]]
     for = "/src/*"
     [headers.values]
       Cache-Control = "no-cache"
   ```
2. Create `README.md` with these sections:
   - `# Desert Thief`: one sentence describing the game.
   - `## Controls`: the controls table from GAME-DESIGN.md.
   - `## Run locally`: `npm run serve`, then open http://localhost:8080.
   - `## Tests`: `npm test`.
   - `## Credits`: "Art: see CREDITS.md. Sound effects are synthesized in code."

## Check
`npm test` passes.

## HUMAN: final QA on the live Netlify URL
`git push`, wait for the deploy, then check in Chrome, Firefox and on a phone:
- [ ] Title → play → win works
- [ ] Title → play → game over works
- [ ] The high score survives a page reload
- [ ] No errors in the browser console (F12)
- [ ] Arrow keys and Space don't scroll the page
- [ ] Switching tabs pauses the game
- [ ] Sound plays after the first key press, and M mutes
- [ ] The game scales sharply in big and small windows

## Done
Tick step 65 in STATUS.md and commit: `Step 65: Ship it`. Congratulations, the game is done!
