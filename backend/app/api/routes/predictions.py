from fastapi import APIRouter

from app.schemas.prediction import PredictionRequest, PredictionResponse

router = APIRouter()


@router.post("/", response_model=PredictionResponse)
def predict_risk(payload: PredictionRequest) -> PredictionResponse:
    """TODO: Invoke ML predictor and risk engine via prediction_service."""
    return PredictionResponse(
        patient_id=payload.patient_id,
        overall_risk_score=0.0,
        risk_category="low",
        disease_risks={},
        feature_importance={},
        model_version="placeholder",
    )
