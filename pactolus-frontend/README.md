# Pactolus Engine AI Frontend

A user-friendly React + TypeScript interface for the Pactolus Engine AI platform. The app allows users to:

- evaluate a business or applicant using the alternative credit API
- see a visual score and plain-language explanation
- upload PDF bank statements for document-based review

## Tech stack

- React 18
- Vite
- TypeScript
- Tailwind CSS
- TanStack Query
- Axios
- Radix UI primitives

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment example:

```bash
cp .env.example .env
```

3. Start the app:

```bash
npm run dev
```

4. Open the app in your browser:

```text
http://localhost:5173
```

## Required backend

This frontend expects the FastAPI backend to be running on port 8000.

Example backend URL:

```bash
VITE_API_URL=http://localhost:8000
```

The app will call:

- `GET /health`
- `POST /api/v1/credit/assess`

## Production build

```bash
npm run build
```

## Deployment idea

For a public demo, deploy the frontend to Vercel and keep the Python API on Render or Railway.

---

## Notes

This frontend is intentionally designed for non-technical users and emphasizes:

- easy form inputs
- score interpretation in plain language
- document upload flow
- sample demo data for product demos
