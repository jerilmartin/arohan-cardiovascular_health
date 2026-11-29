# Arohan – Cardiovascular Health Intelligence Platform

> **Status:** Project Skeleton Initialized (Planned Specification Below)  
> **Jira:** HMS-11 (Project Requirements, Functional Specifications & Clinical Prediction Parameters)  
> **Note:** This document describes the full intended system specification and architecture. Sections marked as planned are not yet implemented.

---

## 1. Project Overview & Problem Statement

**Arohan** is an AI-powered cardiovascular health assessment and risk intelligence platform developed over a 10-week cycle by a team of three.

### Problem Statement
Cardiovascular disease (CVD) remains the leading cause of mortality globally. Clinical data for a single patient is often fragmented across PDF lab reports, scanned prescriptions, CSV telemetry exports, and imaging summaries. Clinicians lack a unified, interactive view that combines normalized measurements, ML-driven risk stratification, and visual physiological simulation, while patients struggle to interpret dense clinical terminology.

### Solution
Arohan ingests multi-format clinical reports, laboratory measurements, and physiological parameters, normalizes them, estimates overall and disease-specific cardiovascular risks using machine learning, visualizes progressive pathophysiology through an interactive cardiovascular simulation, and generates grounded, human-readable patient reports.

---

## 2. Core Components

### Component 1: Clinical Document Ingestion and Risk Assessment
- Multi-file upload supporting **PDF, DOCX, CSV, and images** (PNG/JPG).
- Text extraction and OCR for scanned documents.
- Structured extraction and normalization of cardiovascular parameters.
- ML-based cardiovascular risk prediction:
  - Overall cardiovascular risk score.
  - Disease-specific risk assessment.
- Uploaded and normalized data reflected in the clinical dashboard.

### Component 2: Interactive Cardiovascular Simulation
- Split-screen interface:
  - **Left:** Cardiovascular metrics & risk control dashboard.
  - **Right:** Animated human body focusing on the heart and coronary arteries.
- Initial focus: **Coronary Artery Disease (CAD)** and **Myocardial Ischemia**.
- Progressive visual demonstration:
  1. Healthy heart and coronary artery.
  2. Plaque formation.
  3. Arterial narrowing (stenosis).
  4. Reduced blood flow.
  5. Restricted oxygen supply.
  6. Progressive ischemic changes.
- Modifiable risk factors (smoking, LDL cholesterol, blood pressure) dynamically influence the simulation state.

### Component 3: Clinical Dashboard and Reporting
Two distinct user experiences:

1. **Clinical Dashboard (Clinician-facing)**
   - Detailed patient overview.
   - Physiological, laboratory, and imaging-derived measurements.
   - Overall and disease-specific risk scores.
   - Risk contributors and ML feature importance.
   - Historical trends.
   - Scenario selection (7 baseline/pathological scenarios).
   - Model metadata and version information.

2. **Patient Report (Patient-facing)**
   - Overall risk score and categorical risk tier.
   - Plain-language explanations.
   - Highlighted key measurements and contributors.
   - Progression forecast (when sufficient longitudinal data exists).
   - Grounded medical explanations via RAG.
   - General lifestyle/follow-up recommendations.
   - Executive summary and downloadable PDF export.

---

## 3. Expected Clinical Parameters

### Physiological
- Heart Rate (bpm)
- Blood Pressure (Systolic / Diastolic mmHg)
- Heart Rate Variability (HRV, ms)
- Oxygen Saturation (SpO2, %)
- Corrected QT Interval (QTc, ms)
- ST Segment (mm / mV)
- Pulse Transit Time (PTT, ms)

### Laboratory
- Total Cholesterol (mg/dL)
- LDL Cholesterol (mg/dL)
- HDL Cholesterol (mg/dL)
- Triglycerides (mg/dL)
- Apolipoprotein B (ApoB, mg/dL)

### Imaging-Derived
- Fat Attenuation Index (FAI, HU)
- Coronary Artery Calcium (CAC) Score (Agatston units)

---

## 4. Initial Disease Scenarios

1. Healthy baseline
2. Healthy post-workout
3. Coronary Artery Disease
4. Myocardial Ischemia
5. Cardiac Arrhythmia
6. Hypertensive Heart Disease
7. Heart Failure

*(Rule: Simulated scenario values must never be mixed with actual patient measurements.)*

---

## 5. ML Prediction Pipeline & Risk Scoring

1. **Data Cleaning (`ml/preprocessing/clean_data.py`):** Handle missing values, outliers, and unit standardization.
2. **Feature Engineering (`ml/preprocessing/feature_engineering.py`):** Derive ratios (e.g., Total/HDL, LDL/ApoB), composite indices, and physiological interactions.
3. **Training & Evaluation (`ml/training/`):** Train baseline and gradient-boosted models (Scikit-learn, XGBoost) with cross-validation, ROC-AUC, calibration, and feature importance extraction.
4. **Prediction (`ml/prediction/predictor.py`):** Deterministic inference wrapper loading serialized model artifacts.
5. **Risk Engine (`ml/risk_engine/`):**
   - `risk_score.py`: Computes overall normalized risk score (0–100) and risk category.
   - `disease_risk.py`: Computes disease-specific risk probabilities/scores.

---

## 6. RAG Architecture

Strict separation from ML prediction logic:
1. **Ingestion (`rag/ingestion/document_loader.py`):** Load curated medical guidelines and clinical reference documents.
2. **Processing (`rag/processing/chunking.py`):** Semantically chunk medical texts with metadata preservation.
3. **Embeddings (`rag/embeddings/embedding_model.py`):** Generate dense vector representations.
4. **Retrieval (`rag/retrieval/retriever.py`):** Vector similarity search to retrieve relevant clinical context.
5. **Generation (`rag/generation/explanation_generator.py`):** Produce grounded, citation-backed patient explanations and summaries without fabricating clinical claims.

---

## 7. High-Level System Architecture & Data Flow

```text
[Frontend: Next.js / React / TS / Tailwind]
   ├── /dashboard   (Clinical Dashboard)
   ├── /patient     (Patient Overview & Upload)
   ├── /simulation  (Split-screen Heart & Artery Simulation)
   └── /reports     (Patient Report & PDF Export)
          │
          ▼  REST API (JSON / Multipart)
[Backend: FastAPI / Pydantic]
   ├── /api/patients
   ├── /api/documents  ──► Document Extraction & OCR
   ├── /api/predictions ──► [ML Pipeline & Risk Engine]
   ├── /api/scenarios  ──► [Simulation Engine]
   └── /api/reports    ──► [RAG Explanation Pipeline + PDF]
          │
          ▼
[Database: PostgreSQL / Supabase]
```

### Data Flow
1. User uploads clinical documents via `/patient` -> `POST /api/documents/upload`.
2. Backend extracts text/OCR, parses cardiovascular parameters, normalizes them, and stores patient records.
3. Backend invokes `ml/prediction` + `ml/risk_engine` via `POST /api/predictions` to compute overall risk, disease-specific scores, and feature importance.
4. Clinical dashboard (`/dashboard`) fetches patient records, trends, and predictions.
5. Simulation (`/simulation`) queries `/api/scenarios` and `simulation/engine/progression.py` to model plaque/ischemia progression based on risk factors.
6. Patient report (`/reports`) combines ML risk outputs with `rag/` grounded explanations to render and export a PDF report.

---

## 8. Technology Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Python 3.12, FastAPI, Pydantic, Uvicorn
- **Machine Learning:** Python, Pandas, NumPy, Scikit-learn, XGBoost
- **Document Processing:** PDF extraction, DOCX extraction, CSV processing, OCR
- **Database:** PostgreSQL / Supabase
- **RAG:** Embeddings, Vector DB, Retrieval pipeline, Grounded generation

---

## 9. Functional & Non-Functional Requirements

### Functional Requirements
- Upload and parse multi-format clinical files (PDF, DOCX, CSV, Images).
- Normalize and validate physiological, lab, and imaging parameters.
- Predict overall and disease-specific cardiovascular risks.
- Render interactive split-screen cardiovascular simulation.
- Provide clinician dashboard and patient-friendly downloadable PDF report.

### Non-Functional Requirements
- **Modularity:** Strict separation between `frontend/`, `backend/`, `ml/`, `rag/`, and `simulation/`.
- **Team Scalability:** Clear module boundaries enabling 3 developers to work in parallel.
- **Reliability & Validation:** Strict Pydantic schema validation between API and frontend types.
- **Latency:** Fast inference and responsive UI state updates.

---

## 10. Healthcare Safety & Validation Considerations

- **Decision Support Only:** Arohan is an academic/clinical decision-support prototype and must include clear disclaimers that outputs do not constitute medical diagnosis or treatment advice.
- **Data Integrity:** Simulated scenario parameters must remain strictly isolated from real patient clinical records.
- **Grounded Explanations:** RAG outputs must be strictly grounded in retrieved medical literature to prevent hallucinations.
- **Input Validation:** Physiological and laboratory values must be range-checked and unit-verified before ML inference.
- **Privacy & Security:** No real PII or credentials stored in source control; environment variables used for all secrets.
