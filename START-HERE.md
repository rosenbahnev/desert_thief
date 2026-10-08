# Desert Thief: start here

This folder contains a complete, step-by-step build plan for **Desert Thief**, a browser
platformer in the style of the Sega Genesis *Aladdin*. The plan is written so that a small
local model (qwen3:8b) can build the game **without doing any planning of its own**:
it only ever works on one tiny step with an exact test.

| File | What it is |
|---|---|
| `START-HERE.md` | This guide (for you, the human). |
| `CONVENTIONS.md` | Coding rules. Always give these to the model. |
| `GAME-DESIGN.md` | Every design decision: names, controls, tiles, numbers, object shapes. |
| `STATUS.md` | Checklist of all 65 steps. Tick each step when it is done. |
| `steps/NN/TASK.md` | Instructions for step NN. |
| `steps/NN/tests/` | The tests for step NN, ready to copy. |
| `scripts/start-step.mjs` | Copies a step's tests into `tests/` and builds the prompt. |

---

## 1. One-time setup (you)

1. Install **Node.js 22 or newer**. Check with `node --version`.
2. Install **Ollama**, then run `ollama pull qwen3:8b`.
3. **Make the context window bigger.** Ollama's default is small and silently cuts off long
   prompts, and the model then "forgets" the rules. Do one of these:
   - Set the environment variable `OLLAMA_CONTEXT_LENGTH=16384` and restart Ollama, or
   - inside `ollama run qwen3:8b`, type `/set parameter num_ctx 16384`.
4. Optional but strongly recommended is **Aider**, which edits files and re-runs tests
   automatically:
   ```
   python -m pip install aider-install && aider-install
   ```
5. In this folder run:
   ```
   git init
   git add -A
   git commit -m "Plan"
   ```

## 2. The loop for every step

```
node scripts/start-step.mjs 1
```
This does three things:
- copies `steps/01/tests/*` into `tests/`,
- writes **`CURRENT-STEP.md`**: the rules, the task, the current content of the files
  involved, and the tests (one complete prompt),
- prints that prompt.

Then choose **A** or **B**.

**A. With Aider (recommended)**
```
aider --model ollama_chat/qwen3:8b --read CONVENTIONS.md --read CURRENT-STEP.md --test-cmd "npm test" --auto-test
```
Inside Aider, add the files listed under **Edit:** in the task (`/add public/src/player.js`)
and type: `Do the task in CURRENT-STEP.md.` Aider runs `npm test` after each edit and sends
failures back to the model by itself.

**B. With plain Ollama chat**
Paste the whole of `CURRENT-STEP.md` into the chat. Save the files the model returns.

**Then, for both A and B:**
1. Run `npm test`. **All** tests must pass, including the ones from earlier steps.
2. If something fails, paste the error output and the file back: *"The test fails with this
   error. Fix the file."*
3. If the task has a **Manual check**, run `npm run serve`, open http://localhost:8080 and look.
4. When it passes, tick the step in `STATUS.md` and commit:
   `git add -A` then `git commit -m "Step 1: Package and test runner"`.
5. Move to the next step: `node scripts/start-step.mjs 2`

> Steps 1 and 2: `npm test` only exists after step 1 creates `package.json`. In step 1, run
> `node --test "tests/*.test.js"` directly.

## 3. Steps that need YOU

Some tasks are marked **HUMAN**. The model can't do them:
- **Step 4:** put the repo on GitHub and connect it to Netlify.
- **Step 58:** download free (CC0) art and fill in `CREDITS.md`.
- **Steps 50–53:** the model designs the level sections, but only *you* can play-test them.

## 4. When the model gets stuck

- **It keeps failing the same test after 3 tries:** run `git checkout .` and `git clean -fd public`
  to undo, then start a **fresh chat** with the same prompt. A fresh context often fixes it.
- **It rewrote a file and deleted old functions:** say *"Keep every existing export. Only add
  what the task asks for."* The old tests will catch this.
- **It changed a test file:** restore it with `node scripts/start-step.mjs N` (this re-copies the
  tests). Never accept test changes.
- **It invents its own design:** say *"Follow TASK.md exactly. Do not add features."*
- **A step is still too big:** ask for one function at a time. The test file stays the same.
- **The model "thinks" for very long:** qwen3 has a thinking mode. For simple steps you can add
  `/no_think` at the end of the prompt to make it answer faster.

## 5. Deploying

From step 4 on, every `git push` deploys to Netlify. Netlify runs `npm test` first, so a broken
build never goes live. The game is served from the `public/` folder only.

## 6. Legal note

*Aladdin* (the name, characters, art and music) belongs to Disney and Sega. This game uses
original names (**Desert Thief**, hero **Ali**, boss **the Vizier**), free art and synthesized
sound, so it can be published.
