# MonPhy daily commands. Run `make help` to list them.
.PHONY: local local-stop local-logs api-test deploy seed-aws backend backend-down backend-logs backend-test help up down build test lint logs restart prod prod-down clean install

help:   ## Show commands
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  make %-10s %s\n", $$1, $$2}'

local:  ## Start MonPhy WITHOUT Docker, AI Teacher included (http://localhost:5173); keeps running after the terminal closes
	@$(MAKE) -s local-stop
	@cd backend && perl -MPOSIX -e 'exit if fork; POSIX::setsid(); exec @ARGV' npm run cf:local > ../.monphy-local.log 2>&1 < /dev/null
	@echo "Starting MonPhy (about 30 s)..."
	@for i in $$(seq 1 120); do curl -s -o /dev/null http://localhost:5173/ && break; sleep 1; done
	@curl -s -o /dev/null http://localhost:5173/ && echo "MonPhy running at http://localhost:5173 (stop: make local-stop, logs: make local-logs)" || (echo "Did not start, see: make local-logs"; exit 1)

local-stop: ## Stop the no-Docker MonPhy started with make local
	@-lsof -ti tcp:5173 -sTCP:LISTEN | xargs kill 2>/dev/null; true

local-logs: ## Follow the no-Docker MonPhy logs
	tail -f .monphy-local.log

up:     ## Start the app with hot reload (http://localhost:5173)
	docker compose up -d --build frontend
	@echo "MonPhy running at http://localhost:5173"

down:   ## Stop everything
	docker compose --profile prod --profile backend down

install: ## Re-install packages inside Docker (run after package.json changes)
	docker compose run --rm --no-deps frontend npm install --no-fund --no-audit
	docker compose restart frontend

logs:   ## Follow app logs (Ctrl+C to exit)
	docker compose logs -f frontend

restart: down up ## Restart

test:   ## Run unit tests inside Docker
	docker compose run --rm --no-deps frontend npm test

lint:   ## Run the linter inside Docker
	docker compose run --rm --no-deps frontend npm run lint

build:  ## Build the production image
	docker compose --profile prod build frontend-prod

prod:   ## Run the production build with nginx (http://localhost:8080)
	docker compose --profile prod up -d --build frontend-prod
	@echo "Production preview at http://localhost:8080"

prod-down: ## Stop the production preview
	docker compose --profile prod stop frontend-prod

backend: ## Start DynamoDB Local + local API (http://localhost:3001), create tables, load content
	docker compose --profile backend up -d dynamodb api
	@echo "Local API starting at http://localhost:3001 (first start installs packages, ~1 min). Logs: make backend-logs"

backend-down: ## Stop the local backend (data is kept)
	docker compose --profile backend stop dynamodb api

backend-logs: ## Follow local API logs
	docker compose --profile backend logs -f api

backend-test: ## Run backend unit tests
	cd backend && npm test

api-test: ## Run the Postman API tests with Newman against the local API (start it with: make backend)
	cd backend && npm run test:api

deploy: ## Build and deploy the backend to AWS (needs AWS CLI + SAM CLI, see docs/aws-setup.md)
	cd infra && sam build && sam deploy

clean:  ## Stop and delete containers, volumes and images for MonPhy
	docker compose --profile prod --profile backend down -v --rmi local
