"""Native PDF text extraction and OCR for uploaded clinical documents."""

from __future__ import annotations

from io import BytesIO
from pathlib import Path

import pytesseract
from PIL import Image, UnidentifiedImageError
from pypdfium2 import PdfDocument


SUPPORTED_IMAGE_TYPES = {".png", ".jpg", ".jpeg", ".tif", ".tiff", ".bmp"}


class UnsupportedDocumentError(ValueError):
    """Raised when the uploaded file type is not supported by OCR."""


def _ocr_image(image: Image.Image) -> str:
    # Normalize uncommon modes (including RGBA and palette images) for Tesseract.
    return pytesseract.image_to_string(image.convert("RGB")).strip()


def extract_text(filename: str, content: bytes) -> str:
    """Extract text from an image or each page of a PDF using Tesseract OCR."""
    extension = Path(filename).suffix.lower()
    if extension not in SUPPORTED_IMAGE_TYPES and extension != ".pdf":
        supported = ", ".join(sorted(SUPPORTED_IMAGE_TYPES | {".pdf"}))
        raise UnsupportedDocumentError(f"Unsupported file type. Supported types: {supported}")
    if not content:
        raise ValueError("The uploaded document is empty.")

    if extension in SUPPORTED_IMAGE_TYPES:
        try:
            with Image.open(BytesIO(content)) as image:
                return _ocr_image(image)
        except UnidentifiedImageError as exc:
            raise ValueError("The uploaded file is not a valid image.") from exc

    try:
        document = PdfDocument(content)
    except Exception as exc:
        raise ValueError("The uploaded file is not a valid PDF.") from exc

    page_text: list[str] = []
    try:
        for page_number in range(len(document)):
            page = document[page_number]
            text_page = page.get_textpage()
            native_text = text_page.get_text_range().strip()
            text_page.close()
            if native_text:
                page_text.append(native_text)
                page.close()
                continue
            bitmap = page.render(scale=2)
            with bitmap.to_pil() as image:
                page_text.append(_ocr_image(image))
            page.close()
    finally:
        document.close()
    return "\n\n".join(text for text in page_text if text)
