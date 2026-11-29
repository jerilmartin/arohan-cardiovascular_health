from pydantic import BaseModel

from app.schemas.patient import CardiovascularParameters


class PredictionRequest(BaseModel):
    patient_id: str
    parameters: CardiovascularParameters


class PredictionResponse(BaseModel):
    patient_id: str
    overall_risk_score: float
    risk_category: str
    disease_risks: dict[str, float] = {}
    feature_importance: dict[str, float] = {}
    model_version: str
