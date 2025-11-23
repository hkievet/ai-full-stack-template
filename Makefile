.PHONY: install clean build test migrate dev help

help:
	@echo "Available commands:"
	@echo "  make install  - Install all dependencies"
	@echo "  make clean    - Remove all build artifacts and node_modules"
	@echo "  make build    - Build all packages"
	@echo "  make dev      - Start frontend and backend development servers"
	@echo "  make test     - Run E2E tests"
	@echo "  make migrate  - Run database migrations"

install:
	@echo "Installing dependencies..."
	npm install

clean:
	@echo "Cleaning build artifacts..."
	npm run clean
	rm -rf frontend/node_modules backend/node_modules e2e/node_modules
	rm -rf frontend/dist backend/dist
	rm -rf frontend/build backend/build
	rm -rf frontend/.next backend/.next
	rm -rf storybook-static
	rm -rf playwright-report test-results
	@echo "Clean complete"

build:
	@echo "Building all packages..."
	npm run build
	@echo "Build complete"

test:
	@echo "Running E2E tests..."
	npm run test:e2e

dev:
	@echo "Starting development servers..."
	npm run dev

migrate:
	@echo "Running database migrations..."
	cd backend && npm run migrate

seed:
	@echo "Seeding database with test data..."
	cd backend && npm run seed

reset-db:
	@echo "Resetting database..."
	cd backend && npm run reset-db && npm run migrate && npm run seed


