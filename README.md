# Arohan — Cardiovascular Health Intelligence Platform

Arohan is an academic cardiovascular data and document-processing prototype.
It brings a small data-preparation walkthrough, document text extraction, and
conceptual cardiovascular scenarios into one workspace.

## Workspace

- `frontend/` — Next.js workspace with an interactive preprocessing preview,
  document upload and OCR, a printable review-note composer, and conceptual
  scenario views.
- `backend/` — FastAPI service, including `POST /api/documents/upload` for
  reading digital PDF text and extracting text from scanned PDFs and images.
- `ml/preprocessing/` — reusable cleaning, imputation, categorical encoding,
  scaling, and saved inference artifacts.
- `rag/`, `simulation/` — modular foundations for future grounded guidance and
  cardiovascular scenario work.

The dashboard uses a clearly labeled synthetic example. It is not patient data,
a risk score, or medical advice. OCR output can contain recognition errors and
should be reviewed by a person. Uploaded documents are not saved as patient
records by this prototype.

## Run locally (macOS)

Install Python 3.12, Node.js/npm, and Tesseract OCR. With Homebrew:

```bash
brew install python@3.12 node tesseract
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

Open `http://localhost:3000`. The dashboard includes a synthetic preprocessing
walkthrough. Use **Documents** to upload a PDF or image and review extracted
text. The report workspace can print an editable review note to PDF, and the
scenario explorer switches between conceptual views. Backend health is at
`http://localhost:8000/health`; API docs are at `http://localhost:8000/docs`.

To use the ML preprocessing pipeline, install `ml/requirements.txt` in a
Python 3.12 environment and follow the CSV workflow in
[`ml/data/README.md`](ml/data/README.md).

## Project references

- [context.md](context.md) — System requirements and intended scope
- [goals.md](goals.md) — Project roadmap
- [docs/architecture.md](docs/architecture.md) — System architecture
