# Arohan — Cardiovascular Health Intelligence Platform

Arohan is an academic cardiovascular data and document-processing prototype.
The current UI is a **Sprint 1 walkthrough**: it shows a clearly labeled,
synthetic preprocessing example and a working scanned-document text extraction
flow. It does not train or run a cardiovascular risk model, and it does not
provide diagnosis or treatment advice.

## Sprint 1 walkthrough

- `frontend/` — Next.js workspace shell, overview, synthetic HMS-15 preprocessing
  preview, and document upload/review screen.
- `backend/` — FastAPI API, including PDF/image text extraction at
  `POST /api/documents/upload`.
- `ml/preprocessing/` — reusable cleaning, imputation, encoding, and scaling
  pipeline for CSV training data.
- `rag/`, `simulation/` — project modules outside this Sprint 1 walkthrough.

The dashboard's four-row SBP example is synthetic and illustrative. Uploaded
documents are processed in memory by the upload endpoint; extracted OCR text
can contain recognition errors and must be checked by a person.

## Run locally (macOS)

Install Python 3.12, Node.js/npm, and the Tesseract OCR executable. On macOS
with Homebrew, install Node.js and Tesseract using:

```bash
brew install node tesseract
```

In Terminal 1, from the repository root:

```bash
python3.12 -m venv backend/.venv
source backend/.venv/bin/activate
python -m pip install -r backend/requirements.txt
uvicorn app.main:app --reload --app-dir backend --port 8000
```

In Terminal 2:

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. The dashboard shows the Sprint 1 walkthrough; use
**Patients & documents** to upload a sample PDF or image and view extracted
text. Backend health is available at `http://localhost:8000/health` and API
documentation at `http://localhost:8000/docs`.

If you only need the preprocessing package, install `ml/requirements.txt` in a
Python 3.12 environment and run the documented CSV workflow in
[`ml/data/README.md`](ml/data/README.md).

## Project references

- [context.md](context.md) — Project requirements and intended system scope
- [goals.md](goals.md) — Project roadmap
- [docs/architecture.md](docs/architecture.md) — System architecture
