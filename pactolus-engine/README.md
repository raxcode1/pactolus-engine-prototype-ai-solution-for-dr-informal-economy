# Pactolus Engine AI

Pactolus Engine AI is an enterprise-grade B2B platform for Dominican Republic financial institutions to assess credit risk, monitor anomalies, and issue dynamic micro-loans within informal economic networks.

## Architecture

- FastAPI service layer for REST API exposure
- PostgreSQL + PostGIS for relational and geospatial data
- Redis for caching, rate limiting, and queue coordination
- Celery asynchronous processing for background credit scoring and decision jobs
- Machine learning engines for credit scoring, spatial profiling, micro-loans, and fraud detection

## Quick start

1. Copy `.env.example` to `.env` and configure local environment variables.
2. Start the stack with Docker Compose:

   ```bash
   docker compose -f docker/docker-compose.yml up --build
   ```

3. Run the API locally:

   ```bash
   uvicorn src.main:app --reload
   ```

4. Run the async worker locally when needed:

   ```bash
   celery -A src.core.celery_app worker --loglevel=info
   ```

5. Run tests:

   ```bash
   .\.venv\Scripts\python -m pytest -q
   ```

## Core capabilities

- Alternative credit scoring using informal financial signals
- Localized spatial risk and density assessment
- Dynamic micro-loan sizing and repayment planning
- Fraud and anomaly detection for transaction monitoring
- Background job submission for score execution

## Project layout

The repository contains the baseline platform modules under `src/` and the supporting infrastructure under `docker/`, `docs/`, and `.github/`.
