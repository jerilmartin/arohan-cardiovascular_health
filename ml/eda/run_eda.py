"""Exploratory Data Analysis (EDA) preparation script for cardiovascular datasets.

Run once a raw dataset CSV is placed in `ml/data/`.
"""

from pathlib import Path
from typing import Any


def load_raw_dataset(csv_path: str | Path) -> Any:
    """TODO: Load a raw cardiovascular CSV dataset using pandas."""
    raise NotImplementedError("Dataset loading will be enabled once a dataset is added.")


def summarize_dataset(df: Any) -> dict[str, Any]:
    """TODO: Compute shape, column types, missing value counts, and summary statistics."""
    raise NotImplementedError("EDA summary is not yet implemented.")


def check_target_distribution(df: Any, target_col: str) -> dict[str, Any]:
    """TODO: Inspect class balance and target distribution."""
    raise NotImplementedError("Target distribution check is not yet implemented.")


def run_eda(csv_path: str | Path, target_col: str = "target") -> None:
    """Entry point for running EDA on a sourced cardiovascular dataset."""
    # TODO: Wire load_raw_dataset -> summarize_dataset -> check_target_distribution
    raise NotImplementedError("Place a dataset in ml/data/ and implement EDA steps.")
