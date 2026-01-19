.PHONY: help install dev test lint format clean docker-build docker-up docker-down

help:
	@echo "AI News Radar - Available commands:"
	@echo ""
	@echo "Setup:"
	@echo "  make install          - Install all dependencies"
	@echo "  make install-backend  - Install backend dependencies"
	@echo "  make install-frontend - Install frontend dependencies"
	@echo ""
	@echo "Development:"
	@echo "  make dev              - Run both backend and frontend"
	@echo "  make dev-backend      - Run backend only"
	@echo "  make dev-frontend     - Run frontend only"
	@echo ""
	@echo "Testing & Quality:"
	@echo "  make test             - Run all tests"
	@echo "  make test-backend     - Run backend tests"
	@echo "  make test-frontend    - Run frontend tests"
	@echo "  make lint             - Run linters"
	@echo "  make lint-backend     - Lint backend code"
	@echo "  make lint-frontend    - Lint frontend code"
	@echo "  make format           - Format code"
	@echo "  make format-backend   - Format backend code"
	@echo "  make format-frontend  - Format frontend code"
	@echo ""
	@echo "Docker:"
	@echo "  make docker-build     - Build Docker images"
	@echo "  make docker-up        - Start Docker containers"
	@echo "  make docker-down      - Stop Docker containers"
	@echo ""
	@echo "Cleanup:"
	@echo "  make clean            - Clean all build artifacts"
	@echo "  make clean-backend    - Clean backend artifacts"
	@echo "  make clean-frontend   - Clean frontend artifacts"

# Setup
install: install-backend install-frontend

install-backend:
	cd backend && python -m venv venv && source venv/bin/activate && pip install -r requirements.txt

install-frontend:
	cd frontend && npm install

# Development
dev:
	@echo "Starting AI News Radar..."
	@echo "Backend: http://localhost:8000"
	@echo "Frontend: http://localhost:3000"
	@echo ""
	@echo "Run in separate terminals:"
	@echo "  make dev-backend"
	@echo "  make dev-frontend"

dev-backend:
	cd backend && source venv/bin/activate && uvicorn main:app --reload

dev-frontend:
	cd frontend && npm run dev

# Testing
test: test-backend test-frontend

test-backend:
	cd backend && source venv/bin/activate && pytest tests/ -v

test-frontend:
	cd frontend && npm test

# Linting
lint: lint-backend lint-frontend

lint-backend:
	cd backend && source venv/bin/activate && flake8 . && mypy . --ignore-missing-imports

lint-frontend:
	cd frontend && npm run lint

# Formatting
format: format-backend format-frontend

format-backend:
	cd backend && source venv/bin/activate && black . && isort .

format-frontend:
	cd frontend && npx prettier --write .

# Docker
docker-build:
	docker-compose build

docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

# Cleanup
clean: clean-backend clean-frontend

clean-backend:
	cd backend && rm -rf __pycache__ .pytest_cache .mypy_cache *.egg-info dist build

clean-frontend:
	cd frontend && rm -rf node_modules .next out dist

# Build
build-backend:
	cd backend && source venv/bin/activate && pip install -r requirements.txt

build-frontend:
	cd frontend && npm install && npm run build

# Production
prod-backend:
	cd backend && source venv/bin/activate && gunicorn -w 4 -b 0.0.0.0:8000 main:app

prod-frontend:
	cd frontend && npm run build && npm start
