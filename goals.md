# Arohan – 10-Week Development Roadmap

> **Rule:** All weeks start as `Not Started`. Update task checkboxes and week statuses only when functionality has actually been implemented and verified.

---

## Week 1: Project Foundation and Architecture
**Status:** `Not Started`  
**Objective:** Establish the modular repository structure, configuration files, entry points, and architectural documentation for a 3-person team.

### Planned Tasks
- [ ] Initialize root documentation (`README.md`, `context.md`, `goals.md`, `docs/architecture.md`)
- [ ] Scaffold Next.js + TypeScript + Tailwind frontend with placeholder routes
- [ ] Scaffold FastAPI backend with routers, schemas, services, and DB placeholder
- [ ] Create ML, RAG, Simulation, and Test module skeletons
- [ ] Verify frontend and backend servers start cleanly

### Expected Deliverables
- Working skeletal repository with runnable frontend and backend entry points.

### Completion Checklist
- [ ] Frontend boots on localhost
- [ ] Backend boots on localhost and serves `/health`
- [ ] All team members can run the skeleton locally

---

## Week 2: Dataset Collection and Preprocessing
**Status:** `Not Started`  
**Objective:** Curate cardiovascular datasets and build reproducible data cleaning and feature engineering pipelines.

### Planned Tasks
- [ ] Collect and document public cardiovascular datasets in `ml/data/`
- [ ] Implement missing value handling, outlier checks, and unit normalization in `ml/preprocessing/clean_data.py`
- [ ] Implement derived cardiovascular features in `ml/preprocessing/feature_engineering.py`
- [ ] Write unit tests for preprocessing transformations in `tests/ml/`

### Expected Deliverables
- Cleaned, feature-engineered training datasets and reproducible preprocessing scripts.

### Completion Checklist
- [ ] Preprocessing pipeline runs end-to-end without errors
- [ ] Data schema aligns with backend Pydantic models

---

## Week 3: ML Model Development
**Status:** `Not Started`  
**Objective:** Train, tune, and evaluate cardiovascular risk prediction models.

### Planned Tasks
- [ ] Implement model training pipeline (`ml/training/train.py`) with Scikit-learn / XGBoost
- [ ] Implement evaluation metrics, calibration, and feature importance (`ml/training/evaluate.py`)
- [ ] Serialize baseline trained models into `ml/models/`
- [ ] Document model performance and limitations

### Expected Deliverables
- Trained ML model artifacts and evaluation benchmark report.

### Completion Checklist
- [ ] Model evaluation metrics logged and reviewed
- [ ] Feature importance extraction verified

---

## Week 4: Prediction and Risk Engine
**Status:** `Not Started`  
**Objective:** Build the inference layer and disease-specific risk scoring engine, integrated with the FastAPI backend.

### Planned Tasks
- [ ] Implement `ml/prediction/predictor.py` for model loading and inference
- [ ] Implement overall risk scoring (`ml/risk_engine/risk_score.py`)
- [ ] Implement disease-specific risk assessment (`ml/risk_engine/disease_risk.py`)
- [ ] Connect `backend/app/services/prediction_service.py` and `/api/predictions` route

### Expected Deliverables
- Working `/api/predictions` endpoint returning overall risk, disease-specific scores, and feature importance.

### Completion Checklist
- [ ] Backend prediction tests pass in `tests/backend/`
- [ ] API response matches frontend TypeScript types

---

## Week 5: Multi-Document Ingestion
**Status:** `Not Started`  
**Objective:** Enable uploading and parsing of clinical PDFs, DOCX, CSVs, and images with OCR.

### Planned Tasks
- [ ] Implement file upload handling in `backend/app/api/routes/documents.py`
- [ ] Build PDF, DOCX, CSV extraction and OCR pipeline in `backend/app/services/document_service.py`
- [ ] Extract and normalize physiological, laboratory, and imaging parameters
- [ ] Connect PostgreSQL / Supabase persistence layer (`backend/app/database/connection.py`)

### Expected Deliverables
- End-to-end document upload, parameter extraction, normalization, and persistence.

### Completion Checklist
- [ ] Sample PDF, DOCX, CSV, and image files parse accurately
- [ ] Extracted parameters persist and are queryable via `/api/patients`

---

## Week 6: Technical Clinical Dashboard
**Status:** `Not Started`  
**Objective:** Build the clinician-facing dashboard and patient data upload interface.

### Planned Tasks
- [ ] Implement layout, navigation, and shared UI components in `frontend/src/components/`
- [ ] Build patient overview and document upload page (`/patient`)
- [ ] Build clinical dashboard (`/dashboard`) displaying measurements, risk scores, contributors, feature importance, and historical trends
- [ ] Integrate scenario selection and model metadata display

### Expected Deliverables
- Functional clinical dashboard and patient upload UI wired to backend APIs.

### Completion Checklist
- [ ] Uploaded clinical documents reflect immediately in dashboard metrics
- [ ] All charts and risk tables render real backend responses

---

## Week 7: Cardiovascular Simulation
**Status:** `Not Started`  
**Objective:** Build the split-screen interactive cardiovascular simulation for CAD and myocardial ischemia.

### Planned Tasks
- [ ] Implement all 7 baseline/pathological scenarios in `simulation/scenarios/`
- [ ] Implement progression logic (`simulation/engine/progression.py`) driven by smoking, LDL, and blood pressure
- [ ] Expose scenarios via `backend/app/api/routes/scenarios.py`
- [ ] Build split-screen UI (`/simulation`) with interactive heart/coronary artery visualization on the right and controls/metrics on the left

### Expected Deliverables
- Interactive cardiovascular simulation demonstrating plaque formation, arterial narrowing, reduced flow, and ischemic changes.

### Completion Checklist
- [ ] Risk factor sliders dynamically update simulation state
- [ ] Simulated values remain strictly isolated from real patient records

---

## Week 8: RAG Medical Explanation System
**Status:** `Not Started`  
**Objective:** Build the grounded RAG pipeline for generating plain-language, citation-backed medical explanations.

### Planned Tasks
- [ ] Implement medical guideline loading (`rag/ingestion/document_loader.py`) and chunking (`rag/processing/chunking.py`)
- [ ] Configure embedding model (`rag/embeddings/embedding_model.py`) and vector store retrieval (`rag/retrieval/retriever.py`)
- [ ] Implement grounded explanation generator (`rag/generation/explanation_generator.py`)
- [ ] Write retrieval and grounding verification tests in `tests/rag/`

### Expected Deliverables
- Working RAG pipeline generating grounded medical explanations from patient risk profiles.

### Completion Checklist
- [ ] Explanations cite retrieved clinical guidelines
- [ ] No ML prediction logic is mixed into RAG modules

---

## Week 9: Patient Report Generation
**Status:** `Not Started`  
**Objective:** Build the patient-friendly report view and downloadable PDF export.

### Planned Tasks
- [ ] Implement report assembly in `backend/app/services/report_service.py` combining ML scores and RAG explanations
- [ ] Add progression forecast logic when sufficient historical data exists
- [ ] Implement downloadable PDF generation endpoint (`/api/reports`)
- [ ] Build `/reports` frontend page with executive summary, key contributors, recommendations, and PDF download

### Expected Deliverables
- Complete patient report experience with downloadable PDF output.

### Completion Checklist
- [ ] Generated PDF includes risk tier, key measurements, grounded explanations, and safety disclaimer
- [ ] Frontend report page renders cleanly and triggers PDF download

---

## Week 10: Integration, Testing and Finalisation
**Status:** `Not Started`  
**Objective:** Complete end-to-end integration, automated testing, documentation updates, and final presentation readiness.

### Planned Tasks
- [ ] Run full-stack integration tests across frontend, backend, ML, RAG, and simulation
- [ ] Verify clinical safety disclaimers, error handling, and input validation
- [ ] Update `README.md`, `context.md`, and `docs/architecture.md` to reflect final implementation
- [ ] Conduct final demo dry-run and code cleanup

### Expected Deliverables
- Production-ready academic release of Arohan with passing test suites and complete documentation.

### Completion Checklist
- [ ] All backend, ML, and RAG test suites pass
- [ ] End-to-end user journey verified from document upload to PDF report
