from fastapi import APIRouter

from app.schemas.report import ReportRequest, ReportResponse

router = APIRouter()


@router.post("/", response_model=ReportResponse)
def generate_report(payload: ReportRequest) -> ReportResponse:
    """TODO: Assemble patient report using ML outputs and RAG grounded explanations."""
    return ReportResponse(
        patient_id=payload.patient_id,
        executive_summary="TODO: Grounded summary pending RAG implementation.",
        risk_category="low",
        recommendations=[],
    )
