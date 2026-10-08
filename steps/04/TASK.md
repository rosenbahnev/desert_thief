# Step 04: Netlify config and first deploy

**Goal:** Configure Netlify to serve `public/` and to run the tests before every deploy.

**Edit:** `netlify.toml`

## Instructions (model)
Create `netlify.toml` with exactly this content:
```toml
[build]
  publish = "public"
  command = "npm test"

[build.environment]
  NODE_VERSION = "22"
```

## HUMAN: do this yourself
1. Create an empty repository on GitHub, then:
   `git remote add origin <url>` and `git push -u origin main` (or `master`).
2. On https://app.netlify.com choose **Add new site → Import an existing project → GitHub**,
   then pick the repository. Netlify reads `netlify.toml`, so leave the settings as they are.
3. Wait for the deploy, then open the site URL.

From now on every `git push` deploys automatically, and a failing test stops the deploy.

## Check
`npm test` passes.

## Manual check
The Netlify URL shows the same purple screen as your local server.

## Done
Tick step 04 in STATUS.md and commit: `Step 04: Netlify config`.
