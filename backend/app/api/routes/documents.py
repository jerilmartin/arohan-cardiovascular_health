from fastapi import APIRouter, UploadFile

from app.schemas.document import DocumentUploadResponse

router = APIRouter()


@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile) -> DocumentUploadResponse:
    """TODO: Extract text/OCR and normalize cardiovascular parameters from PDF/DOCX/CSV/image."""
    return DocumentUploadResponse(
        filename=file.filename or "unknown",
        status="pending",
        extracted_parameters={},
    )
