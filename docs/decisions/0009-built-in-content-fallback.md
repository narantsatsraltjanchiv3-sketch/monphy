# 0009. Content is built into the app; the API is optional

- **Status:** Accepted
- **Date:** 2026-12-01

## Context
Internet in Mongolia can be slow or unavailable, especially outside cities. The backend may also be down
or not deployed yet.

## Decision
All learning content (poster catalogue, formulas, dictionary, tips) is **built into the app**. Screens
read content through one data layer (`imageRepo`, `formulaRepo`) that:
1. uses the API if it is configured,
2. falls back to the built-in data if the API is missing, slow or failing,
3. after a failure, uses built-in data for 60 seconds before trying the API again.

Screens do not know where the data came from.

## Consequences
- ✅ The app works before AWS is deployed and when the API is down.
- ✅ Content can still be updated on the server without releasing a new app.
- ❌ Content exists in two places (app and database); the seed script (`npm run seed:local` or `seed:aws` in `backend/`) copies the app's
  content to the database and removes stale rows, so they stay the same.
