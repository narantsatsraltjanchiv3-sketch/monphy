# 0011. Docker for the development environment

- **Status:** Accepted
- **Date:** 2026-11-30

## Context
The development computer had limited disk space and no Node.js installed. Different Node versions on
different computers cause "works on my machine" problems.

## Decision
Run the app, the local backend and DynamoDB Local in **Docker** (`docker-compose.yml`), with short
commands: `make up`, `make test`, `make lint`, `make prod`, `make backend`. Dependencies live in a Docker
volume, so the Mac and the container do not fight over them.

## Consequences
- ✅ Same environment everywhere; a new developer runs one command.
- ✅ The production build (nginx) can be tested locally (`make prod` → port 8080).
- ❌ Docker Desktop itself must be installed and uses memory while running.
