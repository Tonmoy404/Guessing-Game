.PHONY: clean  install  reinstall  dev-auth

install: 
		@echo "installing pnpm *-* "
		pnpm install

clean: 
		@echo ">> cleaning entire node-modules, dist and lock-files <<"
		rm -rf node_modules pnpm-lock.yaml
		rm -rf services/*/node_modules
		rm -rf services/*/dist
		rm -rf packages/*/node_modules
		rm -rf packages/*/dist
		@echo ">> removed perfectly <<"

db-up:  
		docker compose -f deployments/docker-compose.dev.yml up -d

dev-auth:
		pnpm --filter "./packages/*" build
		pnpm --filter "./packages/*" --filter "@guessing-game/auth-service" --parallel run dev

db-migration-gen:
		@read -p "Enter migration name: " name; \
		pnpm --filter @guessing-game/database migration:generate src/migrations/$$name 

db-migration-push:
		pnpm --filter @guessing-game/database migration:push