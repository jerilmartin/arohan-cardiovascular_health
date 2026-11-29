# Arohan System Architecture

## Overview

Arohan follows a modular, decoupled architecture designed for parallel development across three engineers:

1. **Frontend (`frontend/`)**: Next.js App Router application providing four primary views:
   - `/dashboard` — Clinical dashboard
   - `/patient` — Patient profile & multi-document upload
   - `/simulation` — Split-screen cardiovascular simulation
   - `/reports` — Patient-facing report & PDF export
2. **Backend (`backend/`)**: FastAPI service acting as the API gateway and orchestrator.
3. **ML Engine (`ml/`)**: Offline training and online inference/risk scoring modules.
4. **RAG Pipeline (`rag/`)**: Grounded medical explanation retrieval and generation.
5. **Simulation Engine (`simulation/`)**: Scenario definitions and disease progression models.

## Module Boundaries

- **ML vs RAG**: ML predicts quantitative risk scores and feature importance; RAG retrieves medical guidelines to explain those results in plain language. They must remain decoupled.
- **Simulation vs Patient Data**: `simulation/` models hypothetical/scenario states and must never overwrite or mix with real patient records.
- **API Contracts**: `backend/app/schemas/` (Pydantic) and `frontend/src/types/` (TypeScript) must stay synchronized.
