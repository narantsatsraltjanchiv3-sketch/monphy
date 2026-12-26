# Put MonPhy online with Cloudflare

MonPhy runs as **one Cloudflare Worker**: it serves the app, the API (`/api/...`) and MonPhy AI, and keeps
data in a **D1** database (SQLite). No AWS account is needed. Why: [decision 0018](decisions/0018-cloudflare-hosting.md).

| AWS (designed first, `infra/template.yaml`) | Cloudflare (now) |
|---|---|
| S3 + CloudFront (app and images) | Worker static assets (`frontend/dist`, images included) |
| API Gateway + 5 Lambdas + authorizer | One Worker, `backend/src/cf/worker.ts` |
| AI Lambda with a function URL (streaming) | Same Worker, `POST /api/ai` (streaming) |
| 4 DynamoDB tables | D1 tables, `backend/cf/migrations/0001_init.sql` |
| Gemini key in SSM Parameter Store | Worker secret `GEMINI_API_KEY` |
| DynamoDB TTL | Daily cron in the Worker |

The rules are the same code on both: sign-in check, plans and limits, smart model choice, input checks.

## What it costs
The free plan is enough to start: 100,000 requests a day and a 5 GB D1 database. One limit to watch: on the
free plan a request may use only **10 ms of CPU**. MonPhy AI mostly *waits* for Gemini (waiting doesn't count),
so it should fit. If the logs show "Exceeded CPU" errors, the Workers Paid plan ($5 a month) raises the limit.
Gemini itself is paid separately, with MonPhy's Google AI key.

## Steps (once)

Run everything in `backend/`.

### 1. Make a Cloudflare account
Sign up at dash.cloudflare.com (free plan, no card needed). Check Cloudflare's terms for the minimum age;
if you're too young, a parent makes the account. Turn on two-factor login (My Profile → Authentication).

### 2. Log this computer in
```sh
npx wrangler login
```
A browser window opens; click **Allow**. The login is saved on this computer, so on a computer that isn't
yours, run `npx wrangler logout` when you're done.

### 3. Check the Google Client ID
`frontend/.env` must have `VITE_GOOGLE_CLIENT_ID=…` (the same one the app already uses). It's public, not a
secret. The deploy script passes it to the Worker.

### 4. Create the database
```sh
npx wrangler d1 create monphy
```
It prints a `database_id`. Put it in `backend/wrangler.jsonc` in place of `00000000-…`. It isn't a secret.
Then create the tables and load the formulas and images:
```sh
npm run cf:db:remote
npm run cf:seed -- --remote
```

### 5. Give the Worker MonPhy's Gemini key
```sh
npx wrangler secret put GEMINI_API_KEY
```
**Paste the key into the terminal when it asks, never into a chat or a file.** Cloudflare stores it encrypted;
nobody can read it back, not even you.

### 6. Deploy
```sh
npm run cf:deploy
```
It builds the app and uploads everything. The address is printed at the end, like
`https://monphy.<your-name>.workers.dev`.

### 7. Allow sign-in on the new address
Google Cloud Console → APIs & Services → Credentials → your OAuth client → **Authorized JavaScript origins** →
add the address from step 6 (no `/` at the end) → Save. It can take a few minutes to work.

### 8. Check it
Open the address, sign in, open a formula, ask the AI Teacher one question. Logs:
dashboard → Workers & Pages → monphy → Logs (no questions or answers are ever logged, only token counts).

## Deploy from GitHub (nothing to install on your computer)

Cloudflare can build and deploy MonPhy itself on every push to `main`. You only use the Cloudflare
dashboard in a browser; no Node, wrangler or Docker on your computer.

1. **Database (once):** dashboard → **Storage & databases → D1 → Create** → name it `monphy` → Create.
   Copy its **Database ID** and put it in `backend/wrangler.jsonc` in place of `00000000-…` (or ask Claude
   to do it), then push.
2. **Connect the repo:** dashboard → **Workers & Pages → Create → Import a repository** → GitHub → pick
   `monphy`. Fill in:
   | Field | Value |
   |---|---|
   | Project name | `monphy` (must match `"name"` in wrangler.jsonc) |
   | Production branch | `main` |
   | Root directory | empty (`/`) |
   | Build command | `cd backend && npm ci && npm --prefix ../frontend ci` |
   | Deploy command | `cd backend && npm run cf:ci` |
   No build variables are needed: the public Google Client ID is in `backend/scripts/cf-build.ts`.
   Click **Save and Deploy**.
   `npm run cf:ci` first runs all the tests (`cf:check`). If one fails, nothing is changed and the old version stays online.
   Then it creates/updates the tables, loads formulas and images, builds the app and deploys it.
3. **Gemini key:** Workers & Pages → `monphy` → **Settings → Variables and Secrets → Add** → type
   **Secret**, name `GEMINI_API_KEY`, paste the key → Save. (It stays encrypted; nobody can read it back.)
4. **Sign-in:** add the `https://monphy.<your-name>.workers.dev` address to Google's
   **Authorized JavaScript origins** (step 7 above).

From then on: **push to `main` → the new version is online in a few minutes.** Each build's log is in
Workers & Pages → `monphy` → **Deployments**; a failed build keeps the previous version online.

## Every update
```sh
npm run cf:deploy             # new code
npm run cf:seed -- --remote   # only when formulas or images changed
```
A new table or column: add `cf/migrations/0002_….sql`, then `npm run cf:db:remote`.

## Give a student a plan
```sh
npm run cf:plan -- --user <Google sub> --plan pro --months 1 --remote
```

## Read the mistakes students reported
```sh
npm run cf:reports -- --remote
```
One question and answer each, sent only when the student agrees. No names, IDs or photos; deleted after 90 days.

## Run it on your computer
```sh
npm run cf:db:local && npm run cf:seed   # once
npm run cf:dev                           # http://localhost:8787
```
For MonPhy AI locally, put `GEMINI_API_KEY=…` in `backend/.dev.vars` (git-ignored, never uploaded). The same
file can turn on a test token for Postman: `MONPHY_LOCAL=1` and `LOCAL_TEST_TOKEN=<openssl rand -hex 24>`.
The deployed Worker never accepts it, because `.dev.vars` is never uploaded and `MONPHY_LOCAL` isn't set there.

## Tests
`npm test` runs the Cloudflare tests (`test/worker.test.ts`) on a real SQLite database with the real tables and
content, plus all the AWS tests. No account or network needed.
