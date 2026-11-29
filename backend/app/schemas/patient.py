from pydantic import BaseModel


class CardiovascularParameters(BaseModel):
    """Normalized physiological, laboratory, and imaging-derived parameters."""

    # Physiological
    heart_rate: float | None = None
    systolic_bp: float | None = None
    diastolic_bp: float | None = None
    hrv: float | None = None
    spo2: float | None = None
    qtc: float | None = None
    st_segment: float | None = None
    pulse_transit_time: float | None = None
    # Laboratory
    total_cholesterol: float | None = None
    ldl: float | None = None
    hdl: float | None = None
    triglycerides: float | None = None
    apo_b: float | None = None
    # Imaging-derived
    fai: float | None = None
    cac_score: float | None = None


class PatientCreate(BaseModel):
    name: str | None = None
    age: int | None = None
    sex: str | None = None
    smoking_status: bool | None = None


class PatientResponse(PatientCreate):
    id: str
