from typing import Any

from pydantic import BaseModel, Field


class DocumentUploadResponse(BaseModel):
    filename: str
    status: str
    extracted_text: str = ""
    extracted_parameters: dict[str, Any] = Field(default_factory=dict)
