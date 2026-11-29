from pydantic import BaseModel


class ReportRequest(BaseModel):
    patient_id: str
    include_forecast: bool = False


class ReportResponse(BaseModel):
    patient_id: str
    executive_summary: str
    risk_category: str
    recommendations: list[str] = []
