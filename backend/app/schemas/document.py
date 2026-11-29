from typing import Any

from pydantic import BaseModel


class DocumentUploadResponse(BaseModel):
    filename: str
    status: str
    extracted_parameters: dict[str, Any] = {}
