# Pactolus Engine AI — Setup and Run Guide

This document explains how to install, configure, and run the project successfully in a local development environment.

## 1. Project summary

Pactolus Engine AI is a FastAPI-based platform for:

- alternative credit assessment
- fraud detection
- spatial profiling
- micro-loan calculations
- asynchronous jobs with Celery

The project is organized around the following main areas:

- `src/main.py` — FastAPI app entry point
- `src/api/v1/` — versioned API routes
- `src/core/` — core config, DB, security, Celery app
- `src/engines/` — risk, fraud, spatial, and loan engines
- `src/schemas/` — request and response models
- `src/services/` — service-layer business logic
- `tests/` — automated test suite

---

## 2. Requirements

### Python

The project targets Python 3.11.x.

From `pyproject.toml`:

- `python = ">=3.11,<3.14"`

Recommended version:

- Python 3.11.9 or newer

### Package manager

The project uses Poetry for dependency management.

- Poetry recommended: `poetry >= 1.8`

### Runtime services

The project expects these services to be available in development:

- PostgreSQL + PostGIS
- Redis
- optional: Docker Desktop for local containerized startup

### OS

This project runs on:

- Windows 10/11
- Linux/macOS

---

## 3. Dependency list

The project dependencies declared in `pyproject.toml` are:

### Core runtime dependencies

- fastapi = `^0.115.0`
- uvicorn = `^0.30.0` with `standard` extras
- pydantic = `^2.9.2`
- pydantic-settings = `^2.7.0`
- sqlalchemy = `^2.0.35`
- asyncpg = `^0.29.0`
- celery = `^5.5.3`
- PyJWT = `^2.10.1`
- xgboost = `^2.1.2`
- lightgbm = `^4.5.0`
- shap = `^0.46.0`
- scikit-learn = `^1.5.2`
- geopandas = `^1.0.1`
- redis = `^5.0.0`
- psycopg = `^3.2.1` with `binary` extras

### Development dependencies

- pytest = `^8.3.3`
- pytest-asyncio = `^0.24.0`
- httpx = `^0.28.0`
- ruff = `^0.6.5`
- black = `^24.8.0`
- mypy = `^1.11.2`
- pre-commit = `^4.0.0`

---

## 4. Environment variables

The project reads environment settings from `.env`.

Copy the sample file:

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### Bash / Git Bash / WSL

```bash
cp .env.example .env
```

The sample file contains the following values:

```env
APP_NAME="Pactolus Engine AI"
APP_ENV="development"
API_V1_PREFIX="/api/v1"
SECRET_KEY="change-me-in-production"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=60
DATABASE_URL="postgresql+asyncpg://pactolus:pactolus@db:5432/pactolus"
REDIS_URL="redis://redis:6379/0"
LOG_LEVEL="INFO"
XGBOOST_MODEL_PATH="models/xgb_credit_model.json"
LIGHTGBM_MODEL_PATH="models/lgbm_anomaly_model.txt"
```

Important note:

- For local Docker-based development, the default values point to `db` and `redis` service names inside Docker Compose.
- If running the app outside Docker, you may need to use `localhost` or a local Postgres/Redis instance instead.

---

## 5. Recommended setup

### Option A — use the project virtual environment

#### Windows PowerShell

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install poetry
poetry install
```

#### Linux / macOS

```bash
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install poetry
poetry install
```

If you prefer to avoid Poetry, install the dependencies directly:

#### Windows PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

#### Linux / macOS

```bash
source .venv/bin/activate
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

### Option B — use Docker Compose only

This runs the app and the backing services in containers:

```powershell
docker compose -f docker/docker-compose.yml up --build
```

This starts:

- API on port `8000`
- PostgreSQL/PostGIS on port `5432`
- Redis on port `6379`

---

## 6. Running the project

### Start the API locally

#### Windows PowerShell

```powershell
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

#### Linux / macOS

```bash
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

The API should become available at:

- `http://127.0.0.1:8001`
- `http://127.0.0.1:8001/docs` for Swagger UI
- `http://127.0.0.1:8001/health` for health check

### Start the asynchronous worker

#### Windows PowerShell

```powershell
celery -A src.core.celery_app worker --loglevel=info
```

#### Linux / macOS

```bash
celery -A src.core.celery_app worker --loglevel=info
```

This is used for background jobs and asynchronous finance-processing tasks.

---

## 7. Testing the project

Run the test suite from the project root:

```powershell
.\.venv\Scripts\python -m pytest -q
```

or:

```powershell
python -m pytest -q
```

### Smoke test endpoints

You can test the app via the browser or terminal.

#### Windows PowerShell

```powershell
Invoke-RestMethod http://127.0.0.1:8001/health
```

#### Linux / macOS

```bash
curl http://127.0.0.1:8001/health
```

#### Swagger UI

Open:

```text
http://127.0.0.1:8001/docs
```

This is the easiest interface for manually testing the credit endpoint.

---

## 8. Main modules and what they do

### Application entry

- `src/main.py`
  - creates the FastAPI application
  - includes the v1 router
  - exposes the `/health` endpoint

### API routes

- `src/api/v1/router.py`
  - registers routers for credit, loans, fraud, spatial, and jobs

### Core configuration

- `src/core/config.py`
  - loads environment settings via `pydantic-settings`
  - defines the app name, API prefix, secrets, database URL, Redis URL

### Credit engine

- `src/engines/credit_scoring/model.py`
  - computes risk score and explainability output

### Schemas

- `src/schemas/credit.py`
  - validates input to the credit assessment endpoint

### Tasks / worker

- `src/tasks/credit_tasks.py`
  - async or background job tasks

### Database and infrastructure

- `src/core/database.py`
  - database setup and session handling
- `src/core/celery_app.py`
  - Celery app configuration

---

## 9. Common startup commands summary

### Windows PowerShell

```powershell
# create venv
py -3.11 -m venv .venv

# activate
.\.venv\Scripts\Activate.ps1

# install dependencies
python -m pip install --upgrade pip
pip install poetry
poetry install

# run API
python -m uvicorn src.main:app --host 127.0.0.1 --port 8000 --reload

# run worker
celery -A src.core.celery_app worker --loglevel=info

# run tests
python -m pytest -q
```

### Linux / macOS

```bash
# create venv
python3.11 -m venv .venv

# activate
source .venv/bin/activate

# install dependencies
python -m pip install --upgrade pip
pip install poetry
poetry install

# run API
python -m uvicorn src.main:app --host 127.0.0.1 --port 8000 --reload

# run worker
celery -A src.core.celery_app worker --loglevel=info

# run tests
python -m pytest -q
```

### Docker compose

```powershell
docker compose -f docker/docker-compose.yml up --build
```

### Stop the API running on port 8000

```powershell
$pid = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -First 1

if ($pid) {
    Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
}
```

---

## 10. Troubleshooting

### Python or pytest not found

Use the venv explicitly:

```powershell
.\.venv\Scripts\python -m pytest -q
```

If the venv is missing:

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install poetry
poetry install
```

### Port 8000 already in use

Check what is listening:

```powershell
Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue |
    Format-Table LocalAddress, LocalPort, State, OwningProcess
```

Stop the process if needed:

```powershell
$pid = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -First 1

if ($pid) {
    Stop-Process -Id $pid -Force
}
```

### PowerShell script execution blocked

```powershell
Set-ExecutionPolicy -Scope Process Bypass
```

### Missing Docker services

If PostgreSQL or Redis are unavailable, start them with:

```powershell
docker compose -f docker/docker-compose.yml up db redis
```

---

## 11. Quick start checklist

Use this checklist to get the project running quickly:

1. Install Python 3.11
2. Create a local virtual environment
3. Activate the environment
4. Install dependencies with Poetry or pip
5. Copy `.env.example` to `.env`
6. Run PostgreSQL + Redis via Docker or configure your own local services
7. Start the API with uvicorn
8. Run the test suite
9. Use `/docs` to test endpoints manually

---

## 12. Recommended local workflow

For a clean local development workflow:

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install poetry
poetry install
Copy-Item .env.example .env
docker compose -f docker/docker-compose.yml up -d db redis
python -m uvicorn src.main:app --host 127.0.0.1 --port 8000 --reload
python -m pytest -q
```

This is the most reliable setup for working on the project in a Windows environment.
