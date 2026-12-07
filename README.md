# SujiPortfolio

Personal engineering portfolio for **Sujita Patel**, focused on Python backend development and applied AI product engineering.

The site presents selected independent projects, implementation decisions, technical focus areas, a downloadable résumé, and contact links. It is built with React and Vite, with a FastAPI backend and a separate authenticated admin workspace.

## Featured work

- **SoulCare** — social and creator platform using React, Django REST Framework, PostgreSQL, Redis, and Django Channels. Active development; media, live sessions, monetization, and release-readiness work remain subject to validation.
- **UrmiNexus / AIEC** — study-abroad consultancy workflow platform using React, Django REST Framework, and PostgreSQL. AIEC is the initial consultancy tenant. The linked site is a preview, not proof that every workflow is production-ready.
- **SujiPortfolio** — portfolio and AI-assisted inquiry workflow using React, FastAPI, and PostgreSQL. Public visitor capabilities are separated from authenticated admin operations.

## Repository layout

- `frontend/` — React + Vite public portfolio and admin UI
- `backend/` — FastAPI application, database models, migrations, and API routes
- `companion/` — local desktop companion service
- `android-companion/` — Android companion application
- `docs/` — engineering notes and project documentation

## Run the frontend locally

```bash
cd frontend
npm ci
npm run dev
npm run build
```

## Run the backend locally

```bash
cd backend
python -m venv .venv
# Activate the virtual environment, then:
pip install -r requirements.txt
# Configure environment variables using the supplied example file.
uvicorn app.main:app --reload --port 8000
```

The frontend expects the backend URL to be configured for the target environment. See [DEPLOYMENT.md](./DEPLOYMENT.md) before deploying.

## Engineering claims and release status

This repository contains active product work, not a claim that every feature is production-ready or proven at scale. The portfolio distinguishes implemented foundations, partial workflows, and release blockers. No throughput, user-count, latency, revenue, or uptime metrics are published unless they have been measured and can be reproduced.

## Links

- Portfolio: https://sujiportfolio.vercel.app/
- GitHub: https://github.com/Sujitapatel11
- LinkedIn: https://www.linkedin.com/in/suji57/
