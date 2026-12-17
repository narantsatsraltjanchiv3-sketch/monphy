# MonPhy

MonPhy is a bilingual (Mongolian and English) physics learning app for Mongolian students in grades 6 to 12 and college. It is mobile-first and installable as a PWA.

- **Section A:** physics images, sorted by grade (6–12)
- **Section B:** physics formulas, sorted by topic (rendered with KaTeX)
- **AI Teacher:** students sign in with Google and can ask right away with **MonPhy AI**: our server calls Gemini with MonPhy's own key (a Cloudflare Worker secret). Free: 10 questions a day; Pro 15,000₮ and Max 30,000₮ a month, each with a monthly AI budget (see `docs/decisions/0016-monphy-ai-plans.md`). Students can instead connect their **own** Gemini key: it stays encrypted in their browser, goes straight to Google, and our server never sees it.

## Project documents
| Document | What it is |
|---|---|
| [docs/progress.md](docs/progress.md) | Progress report: what is done, timeline, test results, what is left |
| [docs/architecture.md](docs/architecture.md) | How the parts fit together, where data lives, security layers |
| [docs/decisions/](docs/decisions/README.md) | 18 decision records: why each important choice was made |
| [docs/cloudflare-setup.md](docs/cloudflare-setup.md) | Put MonPhy online with Cloudflare, step by step |
| [docs/defense-qa.md](docs/defense-qa.md) | Likely defense questions with short answers |
| [docs/postman.md](docs/postman.md) | Postman / Newman API tests: import, test token, reading results |

## Stack
| Part | Tech |
|---|---|
| Frontend | React + TypeScript + Vite, Tailwind CSS, react-router, react-i18next (mn default, en), KaTeX, PWA |
| Backend | Cloudflare Worker + D1 (live, see [docs/cloudflare-setup.md](docs/cloudflare-setup.md)); AWS Lambda + API Gateway + DynamoDB + S3 via SAM also supported (`infra/`) |
| Local dev | Docker / docker-compose |
| Tests / lint | Vitest, oxlint, Prettier; Postman + Newman API tests (`make api-test`), GitHub Actions |

## Folders
`frontend/` app · `backend/` Lambda code · `infra/` SAM templates · `docs/` guides · `postman/` API tests

## Run with Docker (daily)
```sh
make up       # start with hot reload  -> http://localhost:5173
make logs     # watch logs (Ctrl+C to exit)
make test     # unit tests
make lint     # linter
make down     # stop everything
make prod     # production build on nginx -> http://localhost:8080
make help     # list all commands
```
Same commands from `frontend/`: `npm run docker:up`, `docker:down`, `docker:build`, `docker:test`.

## Run without Docker, AI Teacher included (one command)
```sh
make local        # http://localhost:5173, keeps running after the terminal closes
make local-stop   # stop it
make local-logs   # watch its logs
```
Runs the Cloudflare version on this computer (local database, `backend/.dev.vars` for the Gemini key).
The app is a built copy: run `make local` again after changing code.

## Run without Docker (Node on your Mac)
```sh
cd frontend && npm install && npm run dev
```
Docker keeps its own Linux `node_modules` in a volume, so both ways work side by side.

## Backend (AWS)
`backend/` Lambda handlers (Node.js 22 + TypeScript), `infra/template.yaml` AWS SAM (S3 + CloudFront, DynamoDB, HTTP API, Google token authorizer).
```sh
make backend        # DynamoDB Local + local API on http://localhost:3001 (free, no AWS account)
make backend-test   # backend unit tests
make deploy         # deploy to AWS (see docs/aws-setup.md)
```
Set `VITE_API_BASE_URL` in `frontend/.env` to use the API; leave it empty to use built-in data.

## Secrets
Copy `.env.example` to `frontend/.env`. For MonPhy AI locally, copy `backend/.env.example` to `backend/.env` and type MonPhy's Gemini key there yourself (only the local API container reads it). `.env` files are git-ignored. Never commit keys.
