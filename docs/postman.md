# Postman API tests

The folder `postman/` has everything needed to test the MonPhy API by hand in Postman, or automatically
with Newman (the command-line runner for Postman) on your computer and on GitHub.

| File                                          | What it is                                     |
| --------------------------------------------- | ---------------------------------------------- |
| `postman/MonPhy.postman_collection.json`      | All requests and their tests                   |
| `postman/local.postman_environment.json`      | Addresses for the local API (`make backend`)   |
| `postman/production.postman_environment.json` | Addresses for AWS (fill in after `sam deploy`) |

None of these files contain a token or a key. Never save a real token in them.

## What is tested (21 requests, about 80 checks)

| Folder             | Requests                                                                                                         | Checks on every request                                                                 |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1. Content         | `GET /images` (all, one grade, bad grade → 400), `GET /formulas` (all, one topic, bad topic → 400)               | Status code, response schema, response time under 1 second, no Gemini key in the answer |
| 2. Progress        | `PUT /progress` saves favourites, `GET /progress` reads them back, unknown field → 400, a key-shaped value → 400 | Same                                                                                    |
| 3. Usage           | `GET /usage`: plan, questions today, animations this month                                                       | Same                                                                                    |
| 4. MonPhy AI       | `POST /ai` bad body → 400, kind not allowed → 400, one real question (only with `--ai`)                          | Status, schema; the real question must stream text and finish within 30 seconds         |
| 5. Without sign-in | Every endpoint without a token → **401**, with a fake token → **403**                                            | Status code                                                                             |

Requests in folders 1–4 need a token. When no token is set they are **skipped**, so folder 5 can still run
anywhere.

## 1. Run the tests in the terminal (easiest)

```sh
make backend      # start the local API (once)
make api-test     # run all tests
```

Locally you don't need a Google token. `backend/.env` has a `LOCAL_TEST_TOKEN` (a long random text) that
**only the local API** accepts as a test student. AWS never accepts it. If the line is missing, add one:

```sh
echo "LOCAL_TEST_TOKEN=$(openssl rand -hex 24)" >> backend/.env
docker compose --profile backend up -d --force-recreate api
```

More options (run them in `backend/`):

| Command                                                     | What it does                                                                            |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `npm run test:api`                                          | All tests on the local API                                                              |
| `npm run test:api -- --ai`                                  | Also asks MonPhy AI one real question (uses 1 of the test student's 10 daily questions) |
| `MONPHY_TOKEN=<token> npm run test:api -- --env production` | Tests the AWS API with a real Google token (see step 3)                                 |
| `npm run test:api -- --junit reports/api-tests.xml`         | Also writes a report file (used on GitHub)                                              |

## 2. Import into Postman (to look and click)

1. Open Postman → **Import** → choose the three files in `postman/`.
2. Top right, choose the environment **MonPhy local** (or **MonPhy production**).
3. Click the environment → set **token**: the `LOCAL_TEST_TOKEN` value from `backend/.env` for local, or a
   Google token (step 3) for production. It is a _secret_ variable, so Postman hides it.
4. Right-click the collection **MonPhy API** → **Run collection** → **Run**.
5. To also test a real AI answer, set **runAi** to `true` first.

## 3. Get a test Google token (for AWS)

The real API only accepts a token from "Sign in with Google" for MonPhy's own Client ID.

1. Start the app in development (`make up`) and open http://localhost:5173.
2. Sign in, open the browser's DevTools (F12) → **Network**, open AI Bagsh so the app calls `/api/...`,
   click that request → **Headers** → copy the text after `Authorization: Bearer `.
3. Paste it into Postman's **token** variable, or use it once in the terminal:
   `MONPHY_TOKEN=<paste> npm run test:api -- --env production`.

The token works for **about 1 hour**. It proves who you are, so never share it, never commit it, and never
paste it into a chat.

For production, also open `postman/production.postman_environment.json` and replace `baseUrl` and `aiUrl`
with the `ApiUrl` and `AiUrl` outputs of `sam deploy`, or set `MONPHY_BASE_URL` and `MONPHY_AI_URL` when
running the command.

## 4. Read the results

Newman prints every request, then a table:

```
│              requests │   21 │   0 │
│            assertions │   80 │   0 │
✅ all API checks passed
```

- The **second number** in each row is how many **failed**. 0 means everything is fine.
- A failure is listed below the table with the request name and what was expected, for example
  `expected response to have status code 401 but got 200`. That means an endpoint answered without
  sign-in, a security problem to fix before release.
- `response time under 1 second` failing once right after starting the API is normal (cold start). Run
  again; if it keeps failing, the API is too slow.
- Skipped requests (`No token: skipping …`) mean no token was set; only the folder "Without sign-in" ran.

## 5. On GitHub

`.github/workflows/api-tests.yml` runs on every push and pull request:
backend unit tests → DynamoDB Local → load the content → start the local API with a **one-time random test
token** → Newman. The report (`api-tests.xml`) and the API log are saved with the run (**Actions** →
the run → **Artifacts**). No Google token, Gemini key or AWS access is needed. The real AI question is not
run on GitHub.
