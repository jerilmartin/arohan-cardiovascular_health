# Arohan – Cardiovascular Health Intelligence Platform

**Arohan** is an AI-powered cardiovascular health assessment, simulation, and risk intelligence platform built by a 3-person team over 10 weeks.

> **Current Stage:** Initial Project Skeleton. Core modules, entry points, routes, and placeholders are established; business logic is pending implementation.

## Core Modules

- `frontend/` — Next.js (App Router), React, TypeScript, Tailwind CSS
- `backend/` — FastAPI, Pydantic, Uvicorn REST API
- `ml/` — Data preprocessing, model training, inference, and risk scoring engine
- `rag/` — Clinical guideline ingestion, chunking, embeddings, retrieval, and grounded explanation generation
- `simulation/` — Cardiovascular disease scenarios and progression engine
- `docs/` — Architecture documentation
- `tests/` — Test suites for backend, ML, and RAG

## Documentation

- [context.md](context.md) — Full project specification, parameters, scenarios, and architecture
- [goals.md](goals.md) — 10-week development roadmap and milestones
- [docs/architecture.md](docs/architecture.md) — System architecture overview

## Quick Start (Skeleton)

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API health check: `http://localhost:8000/health`  
API docs (Swagger): `http://localhost:8000/docs`

### 2. Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Frontend app: `http://localhost:3000`
