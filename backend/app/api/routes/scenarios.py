from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def list_scenarios() -> dict[str, list[str]]:
    """TODO: Return scenario definitions from simulation/scenarios/ without mixing with patient data."""
    return {
        "scenarios": [
            "healthy_baseline",
            "healthy_post_workout",
            "coronary_artery_disease",
            "myocardial_ischemia",
            "cardiac_arrhythmia",
            "hypertensive_heart_disease",
            "heart_failure",
        ]
    }
