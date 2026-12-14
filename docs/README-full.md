# Pactolus Engine AI

Pactolus Engine AI is a technical portfolio project designed to demonstrate how AI, data engineering, and modern cloud-native backend design can be applied to one of the most structurally difficult credit markets in Latin America: the Dominican Republic informal economy. The project models a practical prototype for financial institutions seeking to expand access to credit for unbanked and underbanked segments such as colmados, motoconchos, independent micro-entrepreneurs, and informal vendors who rarely have formal payroll records, audited financial statements, or conventional credit bureau histories.

This repository documents the engineering process from concept to prototype implementation. It combines a Python FastAPI backend, geospatial and alternative data signals, explainable ML decisioning, and a modular domain architecture designed to reflect enterprise portfolio patterns expected in production systems.

## 1. Problem Statement (Dominican Republic Context)

The Dominican Republic has a large and economically vital informal sector. Small businesses and independent workers operating as colmados, bodegas, motoconchos, home-based vendors, street merchants, and local service providers frequently lack formalized financial records. In many cases, their cash-based operations are profitable and recurring, but they remain invisible to conventional risk-assessment systems because those systems depend on traditional documentation such as payroll data, formal tax filings, audited income statements, or established credit histories.

This creates a structural market failure:

- formal financial institutions have limited visibility into creditworthiness in informal networks;
- small but solvent borrowers are excluded from working capital and consumer credit;
- lenders rely on incomplete proxies that inflate risk and reduce financial inclusion;
- loan decisions are often based on scarcity of information rather than measurable behavioral patterns.

Pactolus Engine AI addresses this gap by treating alternative data as a first-class signal. The prototype reframes underwriting around transaction behavior, digital top-ups, utility usage patterns, local commercial density, geographic risk clusters, and inferred business activity derived from non-traditional sources. The objective is not to replace formal credit infrastructure, but to enable a more inclusive and explainable evaluation layer for segments historically excluded from standard underwriting flows.

## 2. Prototype Solution

Pactolus Engine AI functions as a prototype solution for digital lending and credit intelligence in the Dominican Republic context. Its architecture combines three core capabilities:

1. Alternative data credit scoring
   - evaluates borrowers using operational evidence rather than only conventional financial history;
   - incorporates informal income signals, transaction intensity, regularity of digital activity, and economic consistency.

2. Spatial economic profiling
   - characterizes commercial activity and micro-market stability at the geographic level;
   - uses location-level signals to estimate risk concentration, commercial density, and neighborhood-level economic resilience;
   - helps explain why borrowers operating in certain zones may display different repayment behavior.

3. Automated PDF bank statement parsing
   - extracts structured financial indicators from uploaded customer documents;
   - converts unstructured PDF statements into normalized portfolio features for assessment;
   - accelerates onboarding and reduces analyst dependence on manual review.

The solution was designed around the strategic themes described in the project reference document: "Pactolus Engine AI Project - It helps banks solve DR Informal Economy Issue.pdf". That reference frames the core business challenge as a financial inclusion problem caused by a mismatch between underserved borrower realities and rigid traditional underwriting standards. The prototype operationalizes that vision by building a modular, explainable, and extensible platform that banks and fintech partners could use to evaluate informal-economy customers with greater transparency and less bias from missing documentation.

The platform models a pragmatic architecture for credit decision support:

- ingestion of alternative financial and geospatial signals;
- domain engines for scoring, fraud, spatial risk, and micro-loans;
- structured, Pydantic-based validation to ensure system reliability;
- asynchronous processing for scalable workflows and background jobs;
- explainability features to support business stakeholder trust and regulatory review.

## 3. Development Process & Toolchain (Portfolio Showcase)

This repository represents a portfolio-grade software engineering effort that spans problem definition, system architecture, experimentation, API design, and implementation strategy. The project is intentionally structured to illustrate sound engineering practices and strategic platform thinking rather than a purely demo-only application.

### Development workflow

The development journey follows a typical enterprise portfolio progression:

1. Problem framing and business domain analysis
   - identify the financial inclusion problem in the Dominican informal economy;
   - map the target actors, risk dimensions, and marketplace constraints.

2. Architecture and module decomposition
   - define domain-specific engines for scoring, fraud, spatial profiling, and loan planning;
   - separate concerns into API, domain logic, schemas, services, and infrastructure layers.

3. Data and decision model prototyping
   - build alternative credit features and heuristic scoring logic;
   - define explainability outputs and risk classification narratives;
   - structure the system so additional ML models can be introduced without destabilizing the application layer.

4. API-first delivery and validation
   - expose versioned endpoints under FastAPI;
   - validate request/response contracts with Pydantic models;
   - use a health-check and modular route design suitable for iterative productization.

5. Operational readiness for portfolio demonstration
   - containerize services with Docker;
   - prepare asynchronous worker execution for scale-out tasks;
   - document local run instructions and environment configuration for technical evaluators.

### Backend stack

The backend stack in this repository is explicitly aligned with a modern Python service architecture:

- Python 3.11+
- FastAPI for API layer and request routing
- Pydantic v2 for strict data validation and schema enforcement
- PostgreSQL + PostGIS for relational and spatial data persistence
- Redis for caching, coordination, and task infrastructure support
- Celery for asynchronous background jobs and decoupled processing
- XGBoost for boosting-based classification and predictive scoring
- PyTorch for advanced ML experimentation and model development work
- SHAP for model explainability and feature attribution analysis
- SQLAlchemy for ORM and database interaction patterns
- Docker for reproducible environments and service orchestration

### Frontend stack

The broader project portfolio includes a modern front-end for dashboarding and user experience, demonstrating the end-to-end architecture expected in a digital financial product:

- React 18+
- TypeScript
- Tailwind CSS
- Vite
- React Query

This frontend layer supports the narrative of an operational risk and decisioning portal where users can review credit scores, upload documents, inspect profiles, and visualize risk metrics. The combined backend/frontend architecture is a strong portfolio signal because it models both the decision engine and the application interface, rather than only a statistical notebook or isolated model prototype.

### Architectural decisions

Several design decisions in this repository are intentional and portfolio-relevant:

- Domain logic is partitioned into distinct engines under `src/engines/` rather than embedding everything inside the API layer.
- Pydantic schema validation keeps data contracts strict, making API behavior more predictable and easier to extend.
- SHAP-inspired explainability methods are embedded in the scoring workflow to make AI output more auditable and stakeholder-friendly.
- Celery and Redis support decoupled background processing in a way that aligns with real financial workflows.
- Docker Compose provides a consistent local environment for application, database, and queue services.
- The project adopts a layered application architecture: `src/api/`, `src/core/`, `src/engines/`, `src/schemas/`, `src/services/`, and `tests/`.

These choices are not merely technical preferences; they reflect the discipline of designing software for explainability, operational reliability, and maintainability in a regulated and data-sensitive domain.

## 4. Original README Integration

The following section preserves the original local setup and execution instructions from the project README and incorporates them into this portfolio document.

### Project summary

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

### Requirements

#### Python

The project targets Python 3.11.x.

From `pyproject.toml`:

- `python = ">=3.11,<3.14"`

Recommended version:

- Python 3.11.9 or newer

#### Package manager

The project uses Poetry for dependency management.

- Poetry recommended: `poetry >= 1.8`

#### Runtime services

The project expects these services to be available in development:

- PostgreSQL + PostGIS
- Redis
- optional: Docker Desktop for local containerized startup

#### OS

This project runs on:

- Windows 10/11
- Linux/macOS

### Dependency list

The project dependencies declared in `pyproject.toml` are:

#### Core runtime dependencies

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

#### Development dependencies

- pytest = `^8.3.3`
- pytest-asyncio = `^0.24.0`
- httpx = `^0.28.0`
- ruff = `^0.6.5`
- black = `^24.8.0`
- mypy = `^1.11.2`
- pre-commit = `^4.0.0`

### Environment variables

The project reads environment settings from `.env`.

Copy the sample file:

#### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

#### Bash / Git Bash / WSL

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

### Recommended setup

#### Option A — use the project virtual environment

##### Windows PowerShell

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install poetry
poetry install
```

##### Linux / macOS

```bash
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install poetry
poetry install
```

If you prefer to avoid Poetry, install the dependencies directly:

##### Windows PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

##### Linux / macOS

```bash
source .venv/bin/activate
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

#### Option B — use Docker Compose only

This runs the app and the backing services in containers:

```powershell
docker compose -f docker/docker-compose.yml up --build
```

This starts:

- API on port `8000`
- PostgreSQL/PostGIS on port `5432`
- Redis on port `6379`

### Running the project

#### Start the API locally

##### Windows PowerShell

```powershell
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

##### Linux / macOS

```bash
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

The API should become available at:

- `http://127.0.0.1:8001`
- `http://127.0.0.1:8001/docs` for Swagger UI
- `http://127.0.0.1:8001/health` for health check

#### Start the asynchronous worker

##### Windows PowerShell

```powershell
celery -A src.core.celery_app worker --loglevel=info
```

##### Linux / macOS

```bash
celery -A src.core.celery_app worker --loglevel=info
```

This is used for background jobs and asynchronous finance-processing tasks.

### Testing the project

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

#### Bash / Git Bash / WSL

```bash
curl http://127.0.0.1:8001/health
```

### Repository structure

```text
pactolus-engine/
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── docs/
│   ├── PROJECT_SETUP.md
│   └── architecture.md
├── src/
│   ├── __init__.py
│   ├── main.py
│   ├── api/
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── credit.py
│   │       ├── fraud.py
│   │       ├── jobs.py
│   │       ├── loans.py
│   │       ├── router.py
│   │       └── spatial.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── celery_app.py
│   │   ├── config.py
│   │   ├── database.py
│   │   └── security.py
│   ├── engines/
│   │   ├── __init__.py
│   │   ├── credit_scoring/
│   │   │   ├── __init__.py
│   │   │   ├── features.py
│   │   │   └── model.py
│   │   ├── fraud_detection/
│   │   │   ├── __init__.py
│   │   │   └── detector.py
│   │   ├── micro_loan/
│   │   │   ├── __init__.py
│   │   │   └── calculator.py
│   │   └── spatial_profiler/
│   │       ├── __init__.py
│   │       └── profiler.py
│   ├── models/
│   │   ├── __init__.py
│   │   └── domain.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── credit.py
│   │   └── loans.py
│   ├── services/
│   │   ├── __init__.py
│   │   └── credit_service.py
│   ├── tasks/
│   │   ├── __init__.py
│   │   └── credit_tasks.py
│   └── tests/
│       ├── __init__.py
│       ├── test_api.py
│       ├── test_credit_engine.py
│       ├── test_fraud_api.py
│       └── test_jobs_api.py
├── .env.example
├── .gitignore
├── Procfile
├── pyproject.toml
├── README.md
├── render.yaml
├── runtime.txt
└── docs/
```

### Portfolio assessment

This repository is intentionally designed as a technology portfolio asset for:

- backend engineering interviews;
- platform architecture assessment;
- AI and data product evaluation;
- fintech and financial inclusion product narratives;
- technical recruiter screening for end-to-end product thinking.

The combination of business context, explainable ML, API design, asynchronous services, spatial intelligence, and modern frontend integration makes Pactolus Engine AI a credible demonstration of technical breadth and product orientation.

## 5. How to Run the Project Online

Pactolus Engine AI is designed to be deployable as a modern cloud-native prototype. The repository includes a deployment configuration for a Python backend service and is intended to be extended to production-style hosting environments such as Render, Railway, Azure App Service, Fly.io, or a custom container platform.

### Option A — deploy the backend on Render

1. Push this repository to GitHub.
2. Sign in to Render and create a New Web Service.
3. Connect the repository and select the root project folder.
4. Use the following settings:
   - Build Command: `pip install --upgrade pip && pip install poetry && poetry config virtualenvs.create false && poetry install --only main --no-interaction --no-root`
   - Start Command: `uvicorn src.main:app --host 0.0.0.0 --port $PORT`
   - Python Version: `3.11.9`
5. Add environment variables from the `.env.example` file and adapt them to the hosted environment.
6. After deployment, verify the health endpoint:
   - `https://<your-render-url>/health`
   - `https://<your-render-url>/docs`

### Option B — deploy the frontend separately

The frontend application in `pactolus-frontend/` is a Vite + React project built for deployment on:

- Vercel
- Netlify
- Cloudflare Pages
- Azure Static Web Apps

Typical steps:

1. Navigate to the `pactolus-frontend/` folder.
2. Install dependencies:

```bash
npm install
```

3. Build the project:

```bash
npm run build
```

4. Deploy the generated `dist/` output to your selected static hosting provider.
5. Configure the frontend API base URL to point to the deployed backend service.

### Option C — use Docker for a full online-style local stack

For demonstration or staging environments, you can run the full stack in Docker:

```bash
docker compose -f pactolus-engine/docker/docker-compose.yml up --build
```

This provides the API, PostgreSQL/PostGIS, and Redis services in a reproducible environment. This is particularly useful for validating system integration before cloud deployment.

### Online deployment notes

- Keep secrets in environment variables, not in source control.
- Run the backend with secure production values for `SECRET_KEY`, `DATABASE_URL`, and `REDIS_URL`.
- Add a proper database and queue configuration before exposing the application externally.
- Implement health checks, monitoring, and structured logging before production release.

## 6. Contributing to Pactolus Engine AI

Pactolus Engine AI is intentionally open to collaboration from developers across the Dominican Republic and the wider Latin American technology community. We welcome contributions from engineers, data scientists, product thinkers, and students who want to help build practical financial inclusion tooling using modern software engineering and AI.

We especially encourage contributions in the following areas:

- alternative credit scoring research and feature engineering;
- geospatial analytics and local economic modeling;
- PDF parsing and document intelligence for financial onboarding;
- backend reliability, observability, and fault tolerance;
- API design, performance tuning, and testing;
- frontend experience improvements for risk dashboards and onboarding flows;
- documentation, architecture diagrams, and technical case studies.

If you are a Dominican developer, student, or technical professional interested in AI, fintech, open-source engineering, or financial inclusion, we invite you to contribute. This project is not only a technical portfolio asset — it is also a proof-of-concept platform for meaningful social and economic impact.

We welcome:

- bug reports and reliability improvements;
- feature proposals and architecture discussions;
- pull requests for new models, endpoints, and UI patterns;
- open collaboration on documentation and product strategy.

The project is best positioned as a community-driven engineering initiative around inclusive financial technology.

---

# Pactolus Engine AI

Pactolus Engine AI es un proyecto de cartera técnica diseñado para demostrar cómo la IA, la ingeniería de datos y el diseño moderno de backends pueden aplicarse a uno de los mercados crediticios más difíciles estructuralmente de América Latina: la economía informal dominicana. El proyecto modela una solución prototipo para instituciones financieras que buscan ampliar el acceso al crédito para segmentos no bancarizados o subatendidos, como colmados, motoconchos, microempresarios independientes y vendedores informales, que rara vez cuentan con nóminas formales, estados financieros auditados o historiales crediticios tradicionales.

Este repositorio documenta el proceso de ingeniería desde la conceptualización hasta la implementación actual del prototipo. Combina un backend en Python con FastAPI, señales geoespaciales y alternativas, decisiones de ML explicables y una arquitectura modular de dominio diseñada para reflejar patrones de ingeniería esperados en sistemas empresariales.

## 1. Declaración del problema (contexto de la República Dominicana)

La República Dominicana tiene un sector informal grande y económicamente vital. Pequeños negocios y trabajadores independientes que operan como colmados, bodegas, motoconchos, vendedores en hogares, comerciantes callejeros y proveedores de servicios locales suelen carecer de registros financieros formales. En muchos casos, sus operaciones en efectivo son rentables y recurrentes, pero permanecen invisibles para los sistemas convencionales de evaluación de riesgo porque dependen de documentación tradicional como nóminas, declaraciones fiscales formales, estados de ingresos auditados o historiales crediticios establecidos.

Esto crea una falla estructural del mercado:

- las instituciones financieras formales tienen visibilidad limitada sobre la solvencia dentro de redes informales;
- pequeños prestatarios solventes quedan excluidos del crédito de capital de trabajo y consumo;
- los prestamistas dependen de proxies incompletos que elevan el riesgo y reducen la inclusión financiera;
- las decisiones de préstamo se basan a menudo en la falta de información, no en patrones comportamentales medibles.

Pactolus Engine AI aborda esta brecha al tratar los datos alternativos como una señal de primera clase. El prototipo reformula la suscripción alrededor del comportamiento de transacciones, recargas digitales, patrones de pago de servicios públicos, densidad comercial local, clusters de riesgo geográfico e inferencia de actividad económica obtenida de fuentes no tradicionales. El objetivo no es reemplazar la infraestructura crediticia formal, sino habilitar una capa de evaluación más inclusiva y explicable para segmentos históricamente excluidos de los flujos estándar de suscripción.

## 2. Solución prototipo

Pactolus Engine AI funciona como una solución prototipo para crédito digital e inteligencia crediticia en el contexto dominicano. Su arquitectura combina tres capacidades clave:

1. Calificación crediticia con datos alternativos
   - evalúa a los prestatarios mediante evidencia operativa en lugar de depender únicamente del historial financiero convencional;
   - incorpora señales de ingresos informales, intensidad de transacciones, regularidad de la actividad digital y consistencia económica.

2. Perfil económico espacial
   - caracteriza la actividad comercial y la estabilidad del micromercado a nivel geográfico;
   - usa señales de ubicación para estimar concentración de riesgo, densidad comercial y resiliencia económica del vecindario;
   - ayuda a explicar por qué prestatarios que operan en ciertas zonas pueden mostrar comportamientos de pago distintos.

3. Análisis automatizado de extractos bancarios en PDF
   - extrae indicadores financieros estructurados a partir de documentos cargados por clientes;
   - convierte extractos PDF no estructurados en características normalizadas para la evaluación;
   - acelera la incorporación y reduce la dependencia de revisión manual por parte del analista.

La solución se diseñó en torno a los temas estratégicos descritos en el documento de referencia del proyecto: "Pactolus Engine AI Project - It helps banks solve DR Informal Economy Issue.pdf". Ese documento enmarca el problema principal como un problema de inclusión financiera causado por una discrepancia entre la realidad de los prestatarios atendidos y los estándares rígidos de suscripción tradicional. El prototipo operacionaliza esa visión mediante la construcción de una plataforma modular, explicable y extensible que bancos y fintech podrían usar para evaluar clientes de la economía informal con mayor transparencia y menos sesgo por documentación faltante.

La plataforma modela una arquitectura pragmática para la toma de decisiones crediticias:

- ingestión de señales económicas alternativas y geoespaciales;
- motores de dominio para scoring, fraude, riesgo espacial y microcréditos;
- validación estructurada basada en Pydantic para garantizar confiabilidad del sistema;
- procesamiento asíncrono para flujos escalables y trabajos en segundo plano;
- capacidades de explicabilidad para reforzar la confianza de stakeholders y la revisión regulatoria.

## 3. Proceso de desarrollo y toolchain (portfolio showcase)

Este repositorio representa un esfuerzo de ingeniería de software de nivel portfolio que cubre desde la definición del problema hasta la arquitectura del sistema, la experimentación, el diseño de API y la estrategia de implementación. El proyecto está estructurado para ilustrar prácticas sólidas de ingeniería y pensamiento estratégico de plataforma, en lugar de limitarse a una aplicación meramente de demostración.

### Flujo de desarrollo

El recorrido de desarrollo sigue una progresión típica de una cartera empresarial:

1. Enmarcado del problema y análisis del dominio
   - identificar el problema de inclusión financiera en la economía informal dominicana;
   - mapear actores objetivo, dimensiones de riesgo y restricciones del mercado.

2. Arquitectura y descomposición modular
   - definir motores de dominio para scoring, fraude, perfil espacial y planificación de préstamos;
   - separar responsabilidades entre capa API, lógica de negocio, esquemas, servicios e infraestructura.

3. Prototipado de datos y modelo de decisión
   - construir características alternativas de crédito y lógica de scoring heurístico;
   - definir salidas de explicabilidad y narrativas de clasificación de riesgo;
   - estructurar el sistema para introducir modelos adicionales sin destabilizar la capa de aplicación.

4. Entrega basada en API y validación
   - exponer endpoints versionados con FastAPI;
   - validar contratos de entrada y salida con modelos Pydantic;
   - usar una verificación de salud y un diseño modular de rutas adecuado para iteración de producto.

5. Preparación operativa para demostración de portfolio
   - contener servicios con Docker;
   - preparar ejecución de workers asíncronos para tareas escalables;
   - documentar instrucciones de ejecución local y configuración de entorno para evaluadores técnicos.

### Stack backend

El stack del backend en este repositorio está alineado explícitamente con una arquitectura moderna de servicios en Python:

- Python 3.11+
- FastAPI para la capa API y enrutamiento de requests
- Pydantic v2 para validación estricta de datos y contratos de esquema
- PostgreSQL + PostGIS para persistencia relacional y geoespacial
- Redis para caché, coordinación y soporte de infraestructura de tareas
- Celery para trabajos en segundo plano y procesamiento desacoplado
- XGBoost para clasificación con boosting y scoring predictivo
- PyTorch para experimentación avanzada de ML y desarrollo de modelos
- SHAP para explicabilidad del modelo y atribución de features
- SQLAlchemy para ORM e interacciones con base de datos
- Docker para entornos reproducibles y orquestación de servicios

### Stack frontend

El portfolio más amplio incluye un frontend moderno para dashboards y experiencia de usuario, demostrando la arquitectura end-to-end esperada en un producto financiero digital:

- React 18+
- TypeScript
- Tailwind CSS
- Vite
- React Query

Esta capa frontend soporta la narrativa de un portal operativo de riesgo y toma de decisiones donde los usuarios pueden revisar scores crediticios, subir documentos, inspeccionar perfiles y visualizar métricas de riesgo. La combinación de backend y frontend es una señal fuerte de portfolio porque modela tanto el motor de decisión como la interfaz de aplicación, en lugar de limitarse a un notebook estadístico o un prototipo aislado del modelo.

### Decisiones de arquitectura

Varias decisiones de diseño en este repositorio son intencionales y relevantes para un portfolio:

- La lógica de dominio está separada en motores distintos bajo `src/engines/` en lugar de incrustarse dentro de la capa API.
- La validación de esquemas con Pydantic mantiene contratos de datos estrictos, haciendo el comportamiento del API más predecible y extensible.
- Los métodos de explicabilidad inspirados en SHAP están integrados en el flujo de scoring para que la salida de IA sea más auditada y amigable para stakeholders.
- Celery y Redis soportan procesamiento de fondo desacoplado en una forma alineada con flujos financieros reales.
- Docker Compose ofrece un entorno local consistente para aplicación, base de datos y servicios de cola.
- El proyecto adopta una arquitectura de aplicación por capas: `src/api/`, `src/core/`, `src/engines/`, `src/schemas/`, `src/services/` y `tests/`.

Estas decisiones no son meras preferencias técnicas; reflejan la disciplina de diseñar software para explicabilidad, confiabilidad operativa y mantenibilidad en un dominio regulado y sensible a los datos.

## 4. Integración del README original

La siguiente sección conserva las instrucciones de configuración local y ejecución del README original y las integra en este documento de portfolio.

### Resumen del proyecto

Pactolus Engine AI es una plataforma basada en FastAPI para:

- evaluación crediticia alternativa
- detección de fraude
- perfilado espacial
- cálculos de micropréstamos
- trabajos asíncronos con Celery

El proyecto está organizado en las siguientes áreas principales:

- `src/main.py` — punto de entrada de la aplicación FastAPI
- `src/api/v1/` — rutas de API versionadas
- `src/core/` — configuración principal, DB, seguridad, Celery app
- `src/engines/` — motores de riesgo, fraude, espacial y préstamos
- `src/schemas/` — modelos de entrada y salida
- `src/services/` — lógica de negocio en la capa de servicios
- `tests/` — suite automatizada de pruebas

### Requisitos

#### Python

El proyecto apunta a Python 3.11.x.

Desde `pyproject.toml`:

- `python = ">=3.11,<3.14"`

Versión recomendada:

- Python 3.11.9 o superior

#### Gestor de paquetes

El proyecto usa Poetry para la gestión de dependencias.

- Poetry recomendado: `poetry >= 1.8`

#### Servicios de runtime

El proyecto espera estos servicios disponibles en desarrollo:

- PostgreSQL + PostGIS
- Redis
- opcional: Docker Desktop para ejecución local en contenedores

#### Sistema operativo

Este proyecto corre en:

- Windows 10/11
- Linux/macOS

### Lista de dependencias

Las dependencias del proyecto declaradas en `pyproject.toml` son:

#### Dependencias principales de runtime

- fastapi = `^0.115.0`
- uvicorn = `^0.30.0` con extras `standard`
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
- psycopg = `^3.2.1` con extras `binary`

#### Dependencias de desarrollo

- pytest = `^8.3.3`
- pytest-asyncio = `^0.24.0`
- httpx = `^0.28.0`
- ruff = `^0.6.5`
- black = `^24.8.0`
- mypy = `^1.11.2`
- pre-commit = `^4.0.0`

### Variables de entorno

El proyecto lee la configuración desde `.env`.

Copia el archivo de ejemplo:

#### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

#### Bash / Git Bash / WSL

```bash
cp .env.example .env
```

El archivo de ejemplo contiene los siguientes valores:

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

Nota importante:

- Para desarrollo local con Docker, los valores por defecto apuntan a los nombres de servicios `db` y `redis` dentro de Docker Compose.
- Si se ejecuta la aplicación fuera de Docker, puede ser necesario usar `localhost` o una instancia local de Postgres/Redis.

### Configuración recomendada

#### Opción A — usar el entorno virtual del proyecto

##### Windows PowerShell

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install poetry
poetry install
```

##### Linux / macOS

```bash
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install poetry
poetry install
```

Si prefieres evitar Poetry, instala las dependencias directamente:

##### Windows PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

##### Linux / macOS

```bash
source .venv/bin/activate
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

#### Opción B — usar solo Docker Compose

Esto ejecuta la aplicación y los servicios de soporte en contenedores:

```powershell
docker compose -f docker/docker-compose.yml up --build
```

Esto inicia:

- API en el puerto `8000`
- PostgreSQL/PostGIS en el puerto `5432`
- Redis en el puerto `6379`

### Ejecutando el proyecto

#### Iniciar la API localmente

##### Windows PowerShell

```powershell
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

##### Linux / macOS

```bash
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

La API debería quedar disponible en:

- `http://127.0.0.1:8001`
- `http://127.0.0.1:8001/docs` para Swagger UI
- `http://127.0.0.1:8001/health` para health check

#### Iniciar el worker asíncrono

##### Windows PowerShell

```powershell
celery -A src.core.celery_app worker --loglevel=info
```

##### Linux / macOS

```bash
celery -A src.core.celery_app worker --loglevel=info
```

Esto se usa para trabajos en segundo plano y tareas asíncronas de procesamiento financiero.

### Probando el proyecto

Ejecuta la suite de pruebas desde la raíz del proyecto:

```powershell
.\.venv\Scripts\python -m pytest -q
```

o:

```powershell
python -m pytest -q
```

### Smoke test de endpoints

Puedes probar la app desde el navegador o la terminal.

#### Windows PowerShell

```powershell
Invoke-RestMethod http://127.0.0.1:8001/health
```

#### Bash / Git Bash / WSL

```bash
curl http://127.0.0.1:8001/health
```

### Estructura del repositorio

```text
pactolus-engine/
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── docs/
│   ├── PROJECT_SETUP.md
│   └── architecture.md
├── src/
│   ├── __init__.py
│   ├── main.py
│   ├── api/
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── credit.py
│   │       ├── fraud.py
│   │       ├── jobs.py
│   │       ├── loans.py
│   │       ├── router.py
│   │       └── spatial.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── celery_app.py
│   │   ├── config.py
│   │   ├── database.py
│   │   └── security.py
│   ├── engines/
│   │   ├── __init__.py
│   │   ├── credit_scoring/
│   │   │   ├── __init__.py
│   │   │   ├── features.py
│   │   │   └── model.py
│   │   ├── fraud_detection/
│   │   │   ├── __init__.py
│   │   │   └── detector.py
│   │   ├── micro_loan/
│   │   │   ├── __init__.py
│   │   │   └── calculator.py
│   │   └── spatial_profiler/
│   │       ├── __init__.py
│   │       └── profiler.py
│   ├── models/
│   │   ├── __init__.py
│   │   └── domain.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── credit.py
│   │   └── loans.py
│   ├── services/
│   │   ├── __init__.py
│   │   └── credit_service.py
│   ├── tasks/
│   │   ├── __init__.py
│   │   └── credit_tasks.py
│   └── tests/
│       ├── __init__.py
│       ├── test_api.py
│       ├── test_credit_engine.py
│       ├── test_fraud_api.py
│       └── test_jobs_api.py
├── .env.example
├── .gitignore
├── Procfile
├── pyproject.toml
├── README.md
├── render.yaml
├── runtime.txt
└── docs/
```

### Evaluación de portfolio

Este repositorio está diseñado intencionalmente como un activo de cartera tecnológica para:

- entrevistas de ingeniería backend;
- evaluación de arquitectura de plataformas;
- análisis de producto de IA y datos;
- narrativas de fintech e inclusión financiera;
- revisión de reclutamiento técnico para pensamiento de producto end-to-end.

La combinación de contexto de negocio, ML explicable, diseño de APIs, servicios asíncronos, inteligencia espacial e integración moderna de frontend hace que Pactolus Engine AI sea una demostración creíble de amplitud técnica y orientación al producto.

---

# Cómo ejecutar el proyecto en línea

Pactolus Engine AI está diseñado para desplegarse como un prototipo moderno basado en la nube. El repositorio incluye una configuración de despliegue para un servicio backend en Python y está pensado para extenderse a entornos cloud de estilo productivo como Render, Railway, Azure App Service, Fly.io o cualquier plataforma de contenedores personalizada.

## Opción A — desplegar el backend en Render

1. Sube este repositorio a GitHub.
2. Inicia sesión en Render y crea un nuevo Web Service.
3. Conecta el repositorio y selecciona la carpeta raíz del proyecto.
4. Usa la siguiente configuración:
   - Build Command: `pip install --upgrade pip && pip install poetry && poetry config virtualenvs.create false && poetry install --only main --no-interaction --no-root`
   - Start Command: `uvicorn src.main:app --host 0.0.0.0 --port $PORT`
   - Python Version: `3.11.9`
5. Agrega las variables de entorno desde el archivo `.env.example` y ajústalas al entorno desplegado.
6. Después del despliegue, verifica el endpoint de salud:
   - `https://<tu-url-de-render>/health`
   - `https://<tu-url-de-render>/docs`

## Opción B — desplegar el frontend por separado

La aplicación frontend en `pactolus-frontend/` es un proyecto Vite + React pensado para desplegarse en:

- Vercel
- Netlify
- Cloudflare Pages
- Azure Static Web Apps

Pasos típicos:

1. Navega a la carpeta `pactolus-frontend/`.
2. Instala dependencias:

```bash
npm install
```

3. Genera la build:

```bash
npm run build
```

4. Despliega la salida generada en `dist/` en tu proveedor estático.
5. Configura la URL base de la API del frontend para apuntar al backend desplegado.

## Opción C — usar Docker para un stack completo estilo online

Para demostración o entornos de staging, puedes ejecutar el stack completo con Docker:

```bash
docker compose -f pactolus-engine/docker/docker-compose.yml up --build
```

Esto proporciona la API, PostgreSQL/PostGIS y Redis en un entorno reproducible. Es especialmente útil para validar integraciones antes del despliegue en la nube.

### Notas de despliegue online

- Mantén los secretos en variables de entorno, no en el control de código.
- Ejecuta el backend con valores seguros de producción para `SECRET_KEY`, `DATABASE_URL` y `REDIS_URL`.
- Agrega una base de datos y una cola de tareas adecuadas antes de exponer la aplicación externamente.
- Implementa health checks, monitoreo y logging estructurado antes de un lanzamiento en producción.

## 6. Contribuciones a Pactolus Engine AI

Pactolus Engine AI está abierto a la colaboración de desarrolladores de la República Dominicana y de la comunidad tecnológica latinoamericana en general. Agradecemos contribuciones de ingenieros, científicos de datos, pensadores de producto y estudiantes que quieran ayudar a construir una herramienta práctica de inclusión financiera con ingeniería moderna y IA.

Especialmente damos la bienvenida a contribuciones en estas áreas:

- investigación en scoring crediticio alternativo y feature engineering;
- analítica geoespacial y modelado económico local;
- parsing de PDFs e inteligencia documental para onboarding financiero;
- confiabilidad del backend, observabilidad y tolerancia a fallos;
- diseño de APIs, optimización del rendimiento y pruebas;
- mejoras de experiencia frontend para dashboards de riesgo y onboarding;
- documentación, diagramas de arquitectura y estudios de caso técnicos.

Si eres un desarrollador dominicano, estudiante o profesional técnico interesado en IA, fintech, software open source o inclusión financiera, te invitamos a contribuir. Este proyecto no es solo un activo técnico de portafolio — también es una prueba de concepto para un impacto social y económico real.

Agradecemos:

- reportes de errores y mejoras de confiabilidad;
- propuestas de nuevas funcionalidades y discusiones de arquitectura;
- pull requests para nuevos modelos, endpoints y patrones de UI;
- colaboración abierta en documentación y estrategia de producto.

El proyecto está mejor posicionado como una iniciativa de ingeniería impulsada por la comunidad alrededor de la tecnología financiera inclusiva.

Pactolus Engine AI es un proyecto de cartera técnica diseñado para demostrar cómo la IA, la ingeniería de datos y el diseño moderno de backends pueden aplicarse a uno de los mercados crediticios más difíciles estructuralmente de América Latina: la economía informal dominicana. El proyecto modela una solución prototipo para instituciones financieras que buscan ampliar el acceso al crédito para segmentos no bancarizados o subatendidos, como colmados, motoconchos, microempresarios independientes y vendedores informales, que rara vez cuentan con nóminas formales, estados financieros auditados o historiales crediticios tradicionales.

Este repositorio documenta el proceso de ingeniería desde la conceptualización hasta la implementación actual del prototipo. Combina un backend en Python con FastAPI, señales geoespaciales y alternativas, decisiones de ML explicables y una arquitectura modular de dominio diseñada para reflejar patrones de ingeniería esperados en sistemas empresariales.

## 1. Declaración del problema (contexto de la República Dominicana)

La República Dominicana tiene un sector informal grande y económicamente vital. Pequeños negocios y trabajadores independientes que operan como colmados, bodegas, motoconchos, vendedores en hogares, comerciantes callejeros y proveedores de servicios locales suelen carecer de registros financieros formales. En muchos casos, sus operaciones en efectivo son rentables y recurrentes, pero permanecen invisibles para los sistemas convencionales de evaluación de riesgo porque dependen de documentación tradicional como nóminas, declaraciones fiscales formales, estados de ingresos auditados o historiales crediticios establecidos.

Esto crea una falla estructural del mercado:

- las instituciones financieras formales tienen visibilidad limitada sobre la solvencia dentro de redes informales;
- pequeños prestatarios solventes quedan excluidos del crédito de capital de trabajo y consumo;
- los prestamistas dependen de proxies incompletos que elevan el riesgo y reducen la inclusión financiera;
- las decisiones de préstamo se basan a menudo en la falta de información, no en patrones comportamentales medibles.

Pactolus Engine AI aborda esta brecha al tratar los datos alternativos como una señal de primera clase. El prototipo reformula la suscripción alrededor del comportamiento de transacciones, recargas digitales, patrones de pago de servicios públicos, densidad comercial local, clusters de riesgo geográfico e inferencia de actividad económica obtenida de fuentes no tradicionales. El objetivo no es reemplazar la infraestructura crediticia formal, sino habilitar una capa de evaluación más inclusiva y explicable para segmentos históricamente excluidos de los flujos estándar de suscripción.

## 2. Solución prototipo

Pactolus Engine AI funciona como una solución prototipo para crédito digital e inteligencia crediticia en el contexto dominicano. Su arquitectura combina tres capacidades clave:

1. Calificación crediticia con datos alternativos
   - evalúa a los prestatarios mediante evidencia operativa en lugar de depender únicamente del historial financiero convencional;
   - incorpora señales de ingresos informales, intensidad de transacciones, regularidad de la actividad digital y consistencia económica.

2. Perfil económico espacial
   - caracteriza la actividad comercial y la estabilidad del micromercado a nivel geográfico;
   - usa señales de ubicación para estimar concentración de riesgo, densidad comercial y resiliencia económica del vecindario;
   - ayuda a explicar por qué prestatarios que operan en ciertas zonas pueden mostrar comportamientos de pago distintos.

3. Análisis automatizado de extractos bancarios en PDF
   - extrae indicadores financieros estructurados a partir de documentos cargados por clientes;
   - convierte extractos PDF no estructurados en características normalizadas para la evaluación;
   - acelera la incorporación y reduce la dependencia de revisión manual por parte del analista.

La solución se diseñó en torno a los temas estratégicos descritos en el documento de referencia del proyecto: "Pactolus Engine AI Project - It helps banks solve DR Informal Economy Issue.pdf". Ese documento enmarca el problema principal como un problema de inclusión financiera causado por una discrepancia entre la realidad de los prestatarios atendidos y los estándares rígidos de suscripción tradicional. El prototipo operacionaliza esa visión mediante la construcción de una plataforma modular, explicable y extensible que bancos y fintech podrían usar para evaluar clientes de la economía informal con mayor transparencia y menos sesgo por documentación faltante.

La plataforma modela una arquitectura pragmática para la toma de decisiones crediticias:

- ingestión de señales económicas alternativas y geoespaciales;
- motores de dominio para scoring, fraude, riesgo espacial y microcréditos;
- validación estructurada basada en Pydantic para garantizar confiabilidad del sistema;
- procesamiento asíncrono para flujos escalables y trabajos en segundo plano;
- capacidades de explicabilidad para reforzar la confianza de stakeholders y la revisión regulatoria.

## 3. Proceso de desarrollo y toolchain (portfolio showcase)

Este repositorio representa un esfuerzo de ingeniería de software de nivel portfolio que cubre desde la definición del problema hasta la arquitectura del sistema, la experimentación, el diseño de API y la estrategia de implementación. El proyecto está estructurado para ilustrar prácticas sólidas de ingeniería y pensamiento estratégico de plataforma, en lugar de limitarse a una aplicación meramente de demostración.

### Flujo de desarrollo

El recorrido de desarrollo sigue una progresión típica de una cartera empresarial:

1. Enmarcado del problema y análisis del dominio
   - identificar el problema de inclusión financiera en la economía informal dominicana;
   - mapear actores objetivo, dimensiones de riesgo y restricciones del mercado.

2. Arquitectura y descomposición modular
   - definir motores de dominio para scoring, fraude, perfil espacial y planificación de préstamos;
   - separar responsabilidades entre capa API, lógica de negocio, esquemas, servicios e infraestructura.

3. Prototipado de datos y modelo de decisión
   - construir características alternativas de crédito y lógica de scoring heurístico;
   - definir salidas de explicabilidad y narrativas de clasificación de riesgo;
   - estructurar el sistema para introducir modelos adicionales sin destabilizar la capa de aplicación.

4. Entrega basada en API y validación
   - exponer endpoints versionados con FastAPI;
   - validar contratos de entrada y salida con modelos Pydantic;
   - usar una verificación de salud y un diseño modular de rutas adecuado para iteración de producto.

5. Preparación operativa para demostración de portfolio
   - contener servicios con Docker;
   - preparar ejecución de workers asíncronos para tareas escalables;
   - documentar instrucciones de ejecución local y configuración de entorno para evaluadores técnicos.

### Stack backend

El stack del backend en este repositorio está alineado explícitamente con una arquitectura moderna de servicios en Python:

- Python 3.11+
- FastAPI para la capa API y enrutamiento de requests
- Pydantic v2 para validación estricta de datos y contratos de esquema
- PostgreSQL + PostGIS para persistencia relacional y geoespacial
- Redis para caché, coordinación y soporte de infraestructura de tareas
- Celery para trabajos en segundo plano y procesamiento desacoplado
- XGBoost para clasificación con boosting y scoring predictivo
- PyTorch para experimentación avanzada de ML y desarrollo de modelos
- SHAP para explicabilidad del modelo y atribución de features
- SQLAlchemy para ORM e interacciones con base de datos
- Docker para entornos reproducibles y orquestación de servicios

### Stack frontend

El portfolio más amplio incluye un frontend moderno para dashboards y experiencia de usuario, demostrando la arquitectura end-to-end esperada en un producto financiero digital:

- React 18+
- TypeScript
- Tailwind CSS
- Vite
- React Query

Esta capa frontend soporta la narrativa de un portal operativo de riesgo y toma de decisiones donde los usuarios pueden revisar scores crediticios, subir documentos, inspeccionar perfiles y visualizar métricas de riesgo. La combinación de backend y frontend es una señal fuerte de portfolio porque modela tanto el motor de decisión como la interfaz de aplicación, en lugar de limitarse a un notebook estadístico o un prototipo aislado del modelo.

### Decisiones de arquitectura

Varias decisiones de diseño en este repositorio son intencionales y relevantes para un portfolio:

- La lógica de dominio está separada en motores distintos bajo `src/engines/` en lugar de incrustarse dentro de la capa API.
- La validación de esquemas con Pydantic mantiene contratos de datos estrictos, haciendo el comportamiento del API más predecible y extensible.
- Los métodos de explicabilidad inspirados en SHAP están integrados en el flujo de scoring para que la salida de IA sea más auditada y amigable para stakeholders.
- Celery y Redis soportan procesamiento de fondo desacoplado en una forma alineada con flujos financieros reales.
- Docker Compose ofrece un entorno local consistente para aplicación, base de datos y servicios de cola.
- El proyecto adopta una arquitectura de aplicación por capas: `src/api/`, `src/core/`, `src/engines/`, `src/schemas/`, `src/services/` y `tests/`.

Estas decisiones no son meras preferencias técnicas; reflejan la disciplina de diseñar software para explicabilidad, confiabilidad operativa y mantenibilidad en un dominio regulado y sensible a los datos.

## 4. Integración del README original

La siguiente sección conserva las instrucciones de configuración local y ejecución del README original y las integra en este documento de portfolio.

### Resumen del proyecto

Pactolus Engine AI es una plataforma basada en FastAPI para:

- evaluación crediticia alternativa
- detección de fraude
- perfilado espacial
- cálculos de micropréstamos
- trabajos asíncronos con Celery

El proyecto está organizado en las siguientes áreas principales:

- `src/main.py` — punto de entrada de la aplicación FastAPI
- `src/api/v1/` — rutas de API versionadas
- `src/core/` — configuración principal, DB, seguridad, Celery app
- `src/engines/` — motores de riesgo, fraude, espacial y préstamos
- `src/schemas/` — modelos de entrada y salida
- `src/services/` — lógica de negocio en la capa de servicios
- `tests/` — suite automatizada de pruebas

### Requisitos

#### Python

El proyecto apunta a Python 3.11.x.

Desde `pyproject.toml`:

- `python = ">=3.11,<3.14"`

Versión recomendada:

- Python 3.11.9 o superior

#### Gestor de paquetes

El proyecto usa Poetry para la gestión de dependencias.

- Poetry recomendado: `poetry >= 1.8`

#### Servicios de runtime

El proyecto espera estos servicios disponibles en desarrollo:

- PostgreSQL + PostGIS
- Redis
- opcional: Docker Desktop para ejecución local en contenedores

#### Sistema operativo

Este proyecto corre en:

- Windows 10/11
- Linux/macOS

### Lista de dependencias

Las dependencias del proyecto declaradas en `pyproject.toml` son:

#### Dependencias principales de runtime

- fastapi = `^0.115.0`
- uvicorn = `^0.30.0` con extras `standard`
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
- psycopg = `^3.2.1` con extras `binary`

#### Dependencias de desarrollo

- pytest = `^8.3.3`
- pytest-asyncio = `^0.24.0`
- httpx = `^0.28.0`
- ruff = `^0.6.5`
- black = `^24.8.0`
- mypy = `^1.11.2`
- pre-commit = `^4.0.0`

### Variables de entorno

El proyecto lee la configuración desde `.env`.

Copia el archivo de ejemplo:

#### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

#### Bash / Git Bash / WSL

```bash
cp .env.example .env
```

El archivo de ejemplo contiene los siguientes valores:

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

Nota importante:

- Para desarrollo local con Docker, los valores por defecto apuntan a los nombres de servicios `db` y `redis` dentro de Docker Compose.
- Si se ejecuta la aplicación fuera de Docker, puede ser necesario usar `localhost` o una instancia local de Postgres/Redis.

### Configuración recomendada

#### Opción A — usar el entorno virtual del proyecto

##### Windows PowerShell

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install poetry
poetry install
```

##### Linux / macOS

```bash
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install poetry
poetry install
```

Si prefieres evitar Poetry, instala las dependencias directamente:

##### Windows PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

##### Linux / macOS

```bash
source .venv/bin/activate
python -m pip install --upgrade pip
pip install fastapi uvicorn[standard] pydantic pydantic-settings sqlalchemy asyncpg celery PyJWT xgboost lightgbm shap scikit-learn geopandas redis psycopg[binary] pytest pytest-asyncio httpx ruff black mypy pre-commit
```

#### Opción B — usar solo Docker Compose

Esto ejecuta la aplicación y los servicios de soporte en contenedores:

```powershell
docker compose -f docker/docker-compose.yml up --build
```

Esto inicia:

- API en el puerto `8000`
- PostgreSQL/PostGIS en el puerto `5432`
- Redis en el puerto `6379`

### Ejecutando el proyecto

#### Iniciar la API localmente

##### Windows PowerShell

```powershell
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

##### Linux / macOS

```bash
python -m uvicorn src.main:app --host 127.0.0.1 --port 8001 --reload
```

La API debería quedar disponible en:

- `http://127.0.0.1:8001`
- `http://127.0.0.1:8001/docs` para Swagger UI
- `http://127.0.0.1:8001/health` para health check

#### Iniciar el worker asíncrono

##### Windows PowerShell

```powershell
celery -A src.core.celery_app worker --loglevel=info
```

##### Linux / macOS

```bash
celery -A src.core.celery_app worker --loglevel=info
```

Esto se usa para trabajos en segundo plano y tareas asíncronas de procesamiento financiero.

### Probando el proyecto

Ejecuta la suite de pruebas desde la raíz del proyecto:

```powershell
.\.venv\Scripts\python -m pytest -q
```

o:

```powershell
python -m pytest -q
```

### Smoke test de endpoints

Puedes probar la app desde el navegador o la terminal.

#### Windows PowerShell

```powershell
Invoke-RestMethod http://127.0.0.1:8001/health
```

#### Bash / Git Bash / WSL

```bash
curl http://127.0.0.1:8001/health
```

### Estructura del repositorio

```text
pactolus-engine/
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── docs/
│   ├── PROJECT_SETUP.md
│   └── architecture.md
├── src/
│   ├── __init__.py
│   ├── main.py
│   ├── api/
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── credit.py
│   │       ├── fraud.py
│   │       ├── jobs.py
│   │       ├── loans.py
│   │       ├── router.py
│   │       └── spatial.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── celery_app.py
│   │   ├── config.py
│   │   ├── database.py
│   │   └── security.py
│   ├── engines/
│   │   ├── __init__.py
│   │   ├── credit_scoring/
│   │   │   ├── __init__.py
│   │   │   ├── features.py
│   │   │   └── model.py
│   │   ├── fraud_detection/
│   │   │   ├── __init__.py
│   │   │   └── detector.py
│   │   ├── micro_loan/
│   │   │   ├── __init__.py
│   │   │   └── calculator.py
│   │   └── spatial_profiler/
│   │       ├── __init__.py
│   │       └── profiler.py
│   ├── models/
│   │   ├── __init__.py
│   │   └── domain.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── credit.py
│   │   └── loans.py
│   ├── services/
│   │   ├── __init__.py
│   │   └── credit_service.py
│   ├── tasks/
│   │   ├── __init__.py
│   │   └── credit_tasks.py
│   └── tests/
│       ├── __init__.py
│       ├── test_api.py
│       ├── test_credit_engine.py
│       ├── test_fraud_api.py
│       └── test_jobs_api.py
├── .env.example
├── .gitignore
├── Procfile
├── pyproject.toml
├── README.md
├── render.yaml
├── runtime.txt
└── docs/
```

### Evaluación de portfolio

Este repositorio está diseñado intencionalmente como un activo de cartera tecnológica para:

- entrevistas de ingeniería backend;
- evaluación de arquitectura de plataformas;
- análisis de producto de IA y datos;
- narrativas de fintech e inclusión financiera;
- revisión de reclutamiento técnico para pensamiento de producto end-to-end.

La combinación de contexto de negocio, ML explicable, diseño de APIs, servicios asíncronos, inteligencia espacial e integración moderna de frontend hace que Pactolus Engine AI sea una demostración creíble de amplitud técnica y orientación al producto.

---

# Resumen ejecutivo

Pactolus Engine AI ejemplifica cómo un equipo de ingeniería puede transformar un problema real de inclusión financiera en una solución técnica con arquitectura modular, capacidades de IA explicables y una narrativa clara para clientes, inversionistas y evaluadores técnicos. El proyecto refleja un enfoque profesional para ingeniería de software de producto en un dominio con alto impacto social y comercial.
