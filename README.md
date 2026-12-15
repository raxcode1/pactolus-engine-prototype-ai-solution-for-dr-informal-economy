# Pactolus Engine AI

**Alternative-data credit scoring for the Dominican Republic's informal economy.**
A full-stack fintech prototype: a FastAPI backend that scores borrowers without a credit history, and a React + TypeScript dashboard that explains each score.

[![CI](https://github.com/raxcode1/pactolus-engine-prototype-ai-solution-for-dr-informal-economy/actions/workflows/ci.yml/badge.svg)](https://github.com/raxcode1/pactolus-engine-prototype-ai-solution-for-dr-informal-economy/actions/workflows/ci.yml)

**Live demo:** _add the Vercel link here_ · **API docs:** _add the Render link here_/docs

> The free API host sleeps when idle, so the first request can take up to a minute.

![Dashboard screenshot](docs/screenshot.png)

## The problem

Colmados, motoconchos and street vendors often run steady, profitable businesses, but they have no payroll slips, audited statements or bureau history. Traditional underwriting can't see them, so they are refused credit or pushed to informal lenders.

Pactolus scores them on the signals they do have: daily cash sales, supplier invoices, phone top-ups, utility payment record and local foot traffic.

## What it does

| Endpoint | Purpose |
|---|---|
| `POST /api/v1/credit/assess` | Score from 300 to 850, a risk band, and each signal's share of the score |
| `POST /api/v1/loans/quote` | Largest loan the borrower can afford and a daily repayment plan |
| `POST /api/v1/statements/analyze` | Read a PDF bank statement in memory: income per day, income steadiness, balance checks |
| `POST /api/v1/fraud/analyze` | Rule-based flags for cash-out spikes, invoice spikes and volatility |
| `GET /api/v1/spatial/profile` | Placeholder zone profile from coordinates |
| `POST /api/v1/jobs/credit-score` | Same scoring through a Celery background job |
| `GET /health` | Health check |

## How the score works

The score is a **transparent, rule-based baseline**, not a trained model. Each signal is scaled to 0–1 against a reference cap, weighted, and mapped to 300–850:

| Signal | Weight |
|---|---|
| Daily cash sales | 30% |
| Utility payment record | 25% |
| Supplier invoice frequency | 20% |
| Foot-traffic index | 15% |
| Phone top-ups | 10% |

When a bank statement is attached, its verified income and steadiness join the score with their own weights; see [docs/statement-format.md](docs/statement-format.md).

Improving any signal can never lower the score, and tests check that. Because every point traces back to an input, the explanation is exact rather than approximated.

**Loan quote.** Affordable daily payment = 30% of daily cash flow, minus what existing debt already takes. The approved amount is capped at what that payment covers in 180 days.

## Tech stack

- **Backend:** Python 3.11, FastAPI, Pydantic v2, Celery, pytest, ruff, mypy
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, Radix UI
- **Delivery:** GitHub Actions CI, Render (API), Vercel (frontend), Docker Compose for local

## Run it locally

```bash
# Backend
cd pactolus-engine
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
uvicorn src.main:app --reload --port 8001           # docs at http://127.0.0.1:8001/docs
pytest

# Frontend (second terminal)
cd pactolus-frontend
cp .env.example .env                                # VITE_API_URL=http://127.0.0.1:8001
npm ci
npm run dev                                         # http://localhost:5173
```

## Project structure

```
pactolus-engine/      FastAPI service
  src/api/v1/         HTTP routes
  src/engines/        credit scoring, loans, fraud, spatial logic
  src/schemas/        request and response models
  tests/              API and business-logic tests
pactolus-frontend/    React + TypeScript dashboard
docs/                 architecture notes and the full project write-up
```

## Limits and next steps

- The score uses hand-set weights. The next step is fitting them on real or synthetic repayment data (logistic regression first) and reporting AUC.
- The spatial profile is a placeholder; a real version would use DR province or neighborhood data.
- The statement reader supports one text-based PDF layout and a made-up sample statement. Scanned statements and real bank layouts are next.
- Loans carry no interest yet; adding a fixed-payment (French) amortization schedule is planned.

The full write-up of the problem, design decisions and setup options is in [docs/README-full.md](docs/README-full.md).

## Author

Raymond Paradell, Software Development student at ITLA and Mathematics student at UASD.
[GitHub](https://github.com/raxcode1) · [LinkedIn](https://www.linkedin.com/in/raxdotpy)

Licensed under the terms in [LICENSE.txt](LICENSE.txt).
