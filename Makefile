.PHONY: clean  install  reinstall  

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