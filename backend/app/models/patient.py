from dataclasses import dataclass


@dataclass
class PatientModel:
    """TODO: Define ORM / database model for patient records."""

    id: str
    name: str | None = None
    age: int | None = None
    sex: str | None = None
