import pytesseract
from fastapi import APIRouter, HTTPException, UploadFile
from starlette.concurrency import run_in_threadpool

from app.schemas.document import DocumentUploadResponse
from app.services.document_service import UnsupportedDocumentError, extract_text

router = APIRouter()
MAX_UPLOAD_BYTES = 25 * 1024 * 1024


@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile) -> DocumentUploadResponse:
    """Extract native text from PDFs or OCR text from scanned PDFs/images."""
    filename = file.filename or "unknown"
    content = await file.read(MAX_UPLOAD_BYTES + 1)
    await file.close()
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="File must be 25 MB or smaller.")
    try:
        extracted_text = await run_in_threadpool(extract_text, filename, content)
    except UnsupportedDocumentError as exc:
        raise HTTPException(status_code=415, detail=str(exc)) from exc
    except pytesseract.TesseractNotFoundError as exc:
        raise HTTPException(
            status_code=503,
            detail="Tesseract OCR is not installed on the backend host.",
        ) from exc
    except pytesseract.TesseractError as exc:
        raise HTTPException(
            status_code=422,
            detail="OCR could not read this document. Try a clearer scan or image.",
        ) from exc
    except (ValueError, OSError) as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return DocumentUploadResponse(
        filename=filename,
        status="processed",
        extracted_text=extracted_text,
        extracted_parameters={},
    )
