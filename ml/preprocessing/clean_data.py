"""Physiological range checks used before imputing cardiovascular data."""

from __future__ import annotations

import re
from typing import Any

import pandas as pd
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.utils.validation import check_is_fitted


# Values outside these broad clinical plausibility ranges are treated as missing.
# The checks are deliberately conservative; they are data-quality rules, not
# clinical thresholds or diagnostic criteria.
PHYSIOLOGICAL_RANGES: dict[str, tuple[float, float]] = {
    "age": (0, 120),
    "heart_rate": (20, 250),
    "pulse": (20, 250),
    "systolic_bp": (40, 300),
    "sbp": (40, 300),
    "diastolic_bp": (20, 200),
    "dbp": (20, 200),
    "spo2": (50, 100),
    "oxygen_saturation": (50, 100),
    "qtc": (200, 800),
    "total_cholesterol": (50, 1000),
    "cholesterol": (50, 1000),
    "ldl": (0, 1000),
    "hdl": (0, 300),
    "triglycerides": (0, 5000),
    "bmi": (5, 100),
    "cac_score": (0, 10000),
}


def _normalized_name(name: Any) -> str:
    return re.sub(r"[^a-z0-9]+", "_", str(name).strip().lower()).strip("_")


class PhysiologicalValueFilter(BaseEstimator, TransformerMixin):
    """Replace implausible values in recognized clinical columns with NaN."""

    def __init__(self, ranges: dict[str, tuple[float, float]] | None = None):
        self.ranges = ranges

    def fit(self, X: pd.DataFrame, y: Any = None) -> "PhysiologicalValueFilter":
        if not isinstance(X, pd.DataFrame):
            raise TypeError("Preprocessing input must be a pandas DataFrame.")
        self.feature_names_in_ = X.columns.to_numpy()
        self.n_features_in_ = len(self.feature_names_in_)
        ranges = self.ranges or PHYSIOLOGICAL_RANGES
        self.column_ranges_ = {
            column: ranges[normalized]
            for column in X.columns
            if (normalized := _normalized_name(column)) in ranges
        }
        return self

    def transform(self, X: pd.DataFrame) -> pd.DataFrame:
        check_is_fitted(self, "feature_names_in_")
        if not isinstance(X, pd.DataFrame):
            raise TypeError("Preprocessing input must be a pandas DataFrame.")
        missing = set(self.feature_names_in_) - set(X.columns)
        if missing:
            raise ValueError(f"Input is missing fitted columns: {sorted(missing)}")
        result = X.loc[:, self.feature_names_in_].copy()
        for column, (minimum, maximum) in self.column_ranges_.items():
            values = pd.to_numeric(result[column], errors="coerce")
            result[column] = values.mask((values < minimum) | (values > maximum))
        return result


def clean_dataset(raw_data: pd.DataFrame) -> pd.DataFrame:
    """Apply range checks, marking impossible numeric values as missing.

    Use ``fit_preprocessing`` for the complete imputation, encoding, and
    scaling pipeline that produces model-ready data.
    """
    cleaner = PhysiologicalValueFilter()
    return cleaner.fit_transform(raw_data)
