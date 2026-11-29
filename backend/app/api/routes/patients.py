from fastapi import APIRouter

from app.schemas.patient import PatientCreate, PatientResponse

router = APIRouter()


@router.get("/", response_model=list[PatientResponse])
def list_patients() -> list[PatientResponse]:
    """TODO: Retrieve patients from database via patient_service."""
    return []


@router.post("/", response_model=PatientResponse)
def create_patient(payload: PatientCreate) -> PatientResponse:
    """TODO: Create and persist a new patient record."""
    return PatientResponse(id="placeholder", name=payload.name, age=payload.age, sex=payload.sex)
