.PHONY: install test lint run up

install:
	cd backend && pip install -e ".[dev]"

test:
	cd backend && pytest -q

lint:
	cd backend && ruff check src tests

run:
	cd backend && uvicorn tradinglab.main:app --reload

up:
	docker compose up --build
