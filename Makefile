# MonPhy daily commands. Run `make help` to list them.
.PHONY: help up down build test lint logs restart prod prod-down clean install

help:   ## Show commands
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  make %-10s %s\n", $$1, $$2}'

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

clean:  ## Stop and delete containers, volumes and images for MonPhy
	docker compose --profile prod --profile backend down -v --rmi local
