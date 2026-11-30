# MonPhy

MonPhy is a bilingual (Mongolian and English) physics learning app for Mongolian students in grades 6 to 12 and college. It is mobile-first and installable as a PWA.

- **Section A:** physics images, sorted by grade (6–12)
- **Section B:** physics formulas, sorted by topic (rendered with KaTeX)
- **AI Teacher:** students sign in with Google and connect their **own** Gemini API key. The key stays in the student's browser and goes straight to the Gemini API. Our server never sees or stores it.

## Stack
| Part | Tech |
|---|---|
| Frontend | React + TypeScript + Vite, Tailwind CSS, react-router, react-i18next (mn default, en), KaTeX, PWA |
| Backend (later) | AWS Lambda + API Gateway + DynamoDB + S3 via AWS SAM |
| Local dev | Docker / docker-compose |
| Tests / lint | Vitest, oxlint, Prettier |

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

## Run without Docker (Node on your Mac)
```sh
cd frontend && npm install && npm run dev
```
Docker keeps its own Linux `node_modules` in a volume, so both ways work side by side.

## Secrets
Copy `.env.example` to `frontend/.env`. `.env` files are git-ignored. Never commit keys.
