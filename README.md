# Pactolus Engine AI

**Alternative-data credit scoring for the Dominican Republic's informal economy.**
A full-stack fintech prototype: a FastAPI backend that scores small businesses without a credit history, reads their bank statements, and explains every point of the score in a React + TypeScript dashboard.

[![CI](https://github.com/raxcode1/pactolus-engine-prototype-ai-solution-for-dr-informal-economy/actions/workflows/ci.yml/badge.svg)](https://github.com/raxcode1/pactolus-engine-prototype-ai-solution-for-dr-informal-economy/actions/workflows/ci.yml)

**Live demo:** [pactolus-engine-prototype.vercel.app](https://pactolus-engine-prototype.vercel.app/) · **API docs:** [pactolus-engine-prototype-ai-soluti.vercel.app/docs](https://pactolus-engine-prototype-ai-soluti.vercel.app/docs)

![Pactolus credit assessment screen with a score of 653, medium risk](docs/screenshot.png)

## Contents

- [The problem](#the-problem)
- [Try it in two minutes](#try-it-in-two-minutes)
- [Features](#features)
- [API](#api)
- [How the score works](#how-the-score-works)
- [Tech stack](#tech-stack)
- [Run it locally](#run-it-locally)
- [Configuration](#configuration)
- [Deploy your own copy on Vercel](#deploy-your-own-copy-on-vercel)
- [Project structure](#project-structure)
- [Limits and next steps](#limits-and-next-steps)

## The problem

Colmados, motoconchos and street vendors often run steady, profitable businesses, but they have no payroll slips, audited statements or bureau history. Traditional underwriting can't see them, so they are refused credit or pushed to informal lenders.

Pactolus scores them on the signals they do have: daily cash sales, supplier invoices, phone top-ups, utility payment record, local foot traffic and, when they have one, a bank statement.

## Try it in two minutes

1. Open the [live demo](https://pactolus-engine-prototype.vercel.app/).
2. Pick an applicant in **Load sample applicant**, or edit the form yourself.
3. Press **Calculate score**. You get a score from 300 to 850, a risk band, a recommendation and a table that shows how much each signal added.
4. Open **Documents** and press **Read sample statement**. Pactolus reads a made-up three-month statement and shows income per day, income steadiness and a balance check.
5. Press **Use in credit assessment**, go back to **Credit assessment** and calculate again. The statement's verified income now takes part in the score.

Please don't upload a real bank statement to the public demo.

All demo data is invented.

## Features

- **Credit assessment.** A transparent, rule-based score from 300 to 850 with a risk band (low ≥ 680, medium ≥ 500, high below) and each signal's share of the score.
- **Bank statement reader.** Reads a text-based PDF statement in memory, checks that every balance adds up, and works out average daily income and income steadiness. Nothing from the file is saved. Details in [docs/statement-format.md](docs/statement-format.md).
- **Loan quote.** The largest loan the borrower can afford and a daily repayment plan.
- **Fraud flags.** Rule-based checks for cash-out spikes, invoice spikes and volatile activity.
- **Background jobs.** The same scoring can run as a Celery job (needs Redis).

## API

Interactive docs (Swagger UI) are at `/docs` on any running API: [live API docs](https://pactolus-engine-prototype-ai-soluti.vercel.app/docs), or `http://127.0.0.1:8001/docs` locally.

| Endpoint | Purpose |
|---|---|
| `POST /api/v1/credit/assess` | Score, risk band and each signal's share of the score |
| `POST /api/v1/statements/analyze` | Read a PDF bank statement (multipart field `file`, up to 1 MB) |
| `POST /api/v1/loans/quote` | Largest affordable loan and a daily repayment plan |
| `POST /api/v1/fraud/analyze` | Rule-based fraud flags |
| `GET /api/v1/spatial/profile` | Placeholder zone profile from coordinates |
| `POST /api/v1/jobs/credit-score` | Same scoring through a Celery background job (needs Redis) |
| `GET /health` | Health check |

### Example: score an applicant

```bash
curl -X POST http://127.0.0.1:8001/api/v1/credit/assess \
  -H "Content-Type: application/json" \
  -d '{
    "applicant_id": "A-1001",
    "business_sector": "Colmado",
    "income_cycle": "daily",
    "daily_cash_sales": 1500,
    "supplier_invoice_frequency": 30,
    "telco_topup_amount": 250,
    "utility_payment_history": 90,
    "foot_traffic_index": 78,
    "geo_latitude": 18.5,
    "geo_longitude": -69.9
  }'
```

```json
{
  "applicant_id": "A-1001",
  "risk_score": 653,
  "risk_band": "medium",
  "explainability": {
    "score": 653,
    "feature_importance": {
      "daily_cash_sales": 0.2336,
      "utility_payment_history": 0.3505,
      "supplier_invoice_frequency": 0.1558,
      "foot_traffic_index": 0.1822,
      "telco_topup_amount": 0.0779
    }
  },
  "statement_used": false
}
```

`feature_importance` is each signal's share of this applicant's score, so the values add up to 1.

### Example: read a statement and use it in the score

```bash
# From the repository root
curl -X POST http://127.0.0.1:8001/api/v1/statements/analyze \
  -F "file=@pactolus-frontend/public/sample-statement.pdf"
```

The response holds the account details, every transaction, any warnings, and a `signals` object. To include the statement in a score, add its two signals to the assessment request:

```json
"statement": { "average_daily_income": 1850.0, "income_stability": 72.0 }
```

The numbers above are placeholders; use the ones the analyze call returns.

## How the score works

The score is a **transparent, rule-based baseline**, not a trained model. Each signal is scaled to 0–1 against a reference cap, multiplied by its weight, and the total is mapped to 300–850.

| Signal | Cap | Weight | Weight with a statement |
|---|---|---|---|
| Daily cash sales | 3,000 | 30% | 20% |
| Utility payment record | 100 | 25% | 20% |
| Supplier invoice frequency | 60 | 20% | 15% |
| Foot-traffic index | 100 | 15% | 12% |
| Phone top-ups | 500 | 10% | 8% |
| Statement: average daily income | 3,000 | – | 15% |
| Statement: income steadiness | 100 | – | 10% |

When a statement is attached, its income is verified by the balance check, so it takes part of the weight of the self-reported signals. Both weight sets add up to 100%.

Improving any signal can never lower the score, and tests check that. Because every point traces back to an input, the explanation is exact rather than approximated.

**Loan quote.** Affordable daily payment = 30% of daily cash flow, minus what existing debt already takes. The approved amount is capped at what that payment covers in 180 days.

## Tech stack

- **Backend:** Python 3.12 (3.11 also works), FastAPI, Pydantic v2, pypdf, Celery, pytest, ruff, mypy
- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS, TanStack Query, axios, Radix UI
- **Delivery:** GitHub Actions CI (lint, type check, tests, build on every push and pull request), Vercel for the API and the frontend

## Run it locally

You need **Python 3.11 or newer** (3.12 recommended), **Node.js 20 or newer** and **Git**.

```bash
git clone https://github.com/raxcode1/pactolus-engine-prototype-ai-solution-for-dr-informal-economy.git
cd pactolus-engine-prototype-ai-solution-for-dr-informal-economy
```

### 1. Backend

macOS / Linux:

```bash
cd pactolus-engine
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn src.main:app --reload --port 8001
```

Windows (PowerShell):

```powershell
cd pactolus-engine
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
uvicorn src.main:app --reload --port 8001
```

Check it at <http://127.0.0.1:8001/health> and <http://127.0.0.1:8001/docs>. The API runs without a database; only the background-jobs endpoint needs Redis.

### 2. Frontend (second terminal)

```bash
cd pactolus-frontend
cp .env.example .env        # Windows: copy .env.example .env
npm ci
npm run dev
```

Open <http://localhost:5173>. The `.env` file points the frontend at `http://127.0.0.1:8001`.

### 3. Tests and checks

These are the same checks CI runs.

```bash
# Backend, from pactolus-engine with the virtual environment active
pytest
ruff check src tests
mypy src

# Frontend, from pactolus-frontend
npm run build               # type check and production build
```

To rebuild the made-up sample statement, run `python -m scripts.make_sample_statement` from `pactolus-engine`.

## Configuration

### Backend (`pactolus-engine/.env` or the host's environment variables)

| Variable | Default | What it does |
|---|---|---|
| `CORS_ORIGINS` | `*` | Browser origins allowed to call the API, comma-separated. In production, set it to the frontend's address, for example `https://pactolus-engine-prototype.vercel.app`. |
| `APP_ENV` | `development` | Environment name. |
| `API_V1_PREFIX` | `/api/v1` | Prefix for every versioned route. |
| `LOG_LEVEL` | `INFO` | Log level. |
| `REDIS_URL` | `redis://redis:6379/0` | Celery broker for the background-jobs endpoint only. |
| `DATABASE_URL`, `SECRET_KEY` | see `.env.example` | Placeholders for planned features; the current endpoints don't use them. Change `SECRET_KEY` before any real use. |

### Frontend (`pactolus-frontend/.env`)

| Variable | Default | What it does |
|---|---|---|
| `VITE_API_URL` | `http://127.0.0.1:8001` | Address of the API, with no trailing slash. Vite builds it into the site, so after changing it you have to rebuild or redeploy. |

## Deploy your own copy on Vercel

Both parts run on Vercel's free Hobby plan as **two projects from the same repository**.

1. **API project.** In Vercel, choose **Add New → Project**, import the repository and set **Root Directory** to `pactolus-engine`. Vercel finds the FastAPI app through `[tool.vercel]` in `pyproject.toml` and uses Python 3.12 from `.python-version`. Deploy, then open `https://<your-api>.vercel.app/health` to check it.
2. **Frontend project.** Import the same repository again, set **Root Directory** to `pactolus-frontend` and the framework to **Vite**. Under **Environment Variables**, add `VITE_API_URL` with the API's production address from step 1. Deploy.
3. **Lock down CORS (optional).** In the API project, add `CORS_ORIGINS` with the frontend's production address and redeploy the API.

Use the **production** addresses (the short `*.vercel.app` ones in each project's Domains list) for links. Vercel's deployment protection asks visitors to sign in on the longer per-deployment addresses.

Every push to `main` redeploys both projects, and every pull request gets preview deployments.

## Project structure

```
pactolus-engine/                FastAPI service
  src/main.py                   app, CORS and router setup
  src/api/v1/                   HTTP routes (credit, statements, loans, fraud, spatial, jobs)
  src/engines/credit_scoring/   score, weights and explanation
  src/engines/statement_reader/ PDF text, statement parsing, income signals, sample statement
  src/engines/                  loan, fraud and spatial logic
  src/schemas/                  request and response models
  src/core/                     settings, Celery app
  scripts/                      helper scripts (sample statement)
  tests/                        API and business-logic tests
pactolus-frontend/              React + TypeScript dashboard
  src/pages/                    Credit assessment and Documents pages
  src/components/               score gauge, factor table, statement upload and summary
  src/services/api.ts           API calls
  public/sample-statement.pdf   made-up demo statement
docs/                           statement format, full write-up, screenshot
.github/workflows/ci.yml        CI for both parts
```

## Limits and next steps

- The score uses hand-set weights. The next step is fitting them on real or synthetic repayment data (logistic regression first) and reporting AUC.
- The statement reader supports one text-based PDF layout and a made-up sample statement. Scanned statements and real bank layouts are next.
- The spatial profile is a placeholder; a real version would use DR province or neighborhood data.
- Loans carry no interest yet; a fixed-payment (French) amortization schedule is planned.
- There are no user accounts; anyone with the link can use the demo.

The full write-up of the problem, design decisions and setup options is in [docs/README-full.md](docs/README-full.md).

## Author

Raymond Paradell, Software Development student at ITLA and Mathematics student at UASD.
[GitHub](https://github.com/raxcode1) · [LinkedIn](https://www.linkedin.com/in/raxdotpy)

Licensed under the terms in [LICENSE.txt](LICENSE.txt).
