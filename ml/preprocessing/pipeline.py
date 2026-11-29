"""Fit and reuse the cardiovascular cleaning and transformation pipeline."""

from __future__ import annotations

from pathlib import Path
from typing import Literal

import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import KNNImputer, SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder, RobustScaler, StandardScaler

from ml.preprocessing.clean_data import PhysiologicalValueFilter

ImputationStrategy = Literal["median", "knn"]
ScalerName = Literal["standard", "robust"]
EncodingName = Literal["onehot", "ordinal"]


def make_preprocessing_pipeline(
    data: pd.DataFrame,
    *,
    imputation: ImputationStrategy = "median",
    scaling: ScalerName = "standard",
    encoding: EncodingName = "onehot",
    knn_neighbors: int = 5,
) -> Pipeline:
    """Build an unfitted pipeline using the input frame's numeric/categorical columns."""
    if not isinstance(data, pd.DataFrame):
        raise TypeError("Preprocessing input must be a pandas DataFrame.")
    if data.empty or len(data.columns) == 0:
        raise ValueError("Provide a non-empty DataFrame with at least one feature.")
    if data.columns.duplicated().any():
        raise ValueError("Input column names must be unique.")
    if imputation not in ("median", "knn"):
        raise ValueError("imputation must be 'median' or 'knn'.")
    if scaling not in ("standard", "robust"):
        raise ValueError("scaling must be 'standard' or 'robust'.")
    if encoding not in ("onehot", "ordinal"):
        raise ValueError("encoding must be 'onehot' or 'ordinal'.")
    if knn_neighbors < 1:
        raise ValueError("knn_neighbors must be at least 1.")

    # Clinical values may arrive as numeric strings; infer types after the
    # range filter has normalized recognized measurement columns.
    cleaned_data = PhysiologicalValueFilter().fit_transform(data)
    numeric_columns = cleaned_data.select_dtypes(include=[np.number]).columns.tolist()
    categorical_columns = [column for column in cleaned_data.columns if column not in numeric_columns]
    if not numeric_columns and not categorical_columns:
        raise ValueError("No numeric or categorical columns were found.")

    if numeric_columns:
        if imputation == "median":
            numeric_imputer = SimpleImputer(strategy="median", keep_empty_features=True)
        else:
            numeric_imputer = KNNImputer(
                n_neighbors=knn_neighbors,
                weights="distance",
                keep_empty_features=True,
            )
        scaler = StandardScaler() if scaling == "standard" else RobustScaler()
        numeric_pipeline = Pipeline([
            ("imputer", numeric_imputer),
            ("scaler", scaler),
        ])
    else:
        numeric_pipeline = "drop"

    if categorical_columns:
        categorical_imputer = SimpleImputer(
            strategy="constant", fill_value="__missing__", keep_empty_features=True
        )
        encoder = (
            OneHotEncoder(handle_unknown="ignore", sparse_output=False)
            if encoding == "onehot"
            else OrdinalEncoder(handle_unknown="use_encoded_value", unknown_value=-1)
        )
        categorical_pipeline = Pipeline([
            ("imputer", categorical_imputer),
            ("encoder", encoder),
        ])
    else:
        categorical_pipeline = "drop"

    transformations = ColumnTransformer(
        [
            ("numeric", numeric_pipeline, numeric_columns),
            ("categorical", categorical_pipeline, categorical_columns),
        ],
        remainder="drop",
        sparse_threshold=0,
        verbose_feature_names_out=True,
    )
    return Pipeline([
        ("clinical_range_filter", PhysiologicalValueFilter()),
        ("features", transformations),
    ])


def _as_frame(values: np.ndarray, pipeline: Pipeline, index: pd.Index) -> pd.DataFrame:
    names = pipeline.named_steps["features"].get_feature_names_out()
    result = pd.DataFrame(values, columns=names, index=index)
    if result.isna().any().any():
        columns = result.columns[result.isna().any()].tolist()
        raise ValueError(f"Pipeline produced unhandled missing values in: {columns}")
    return result


def fit_preprocessing(
    data: pd.DataFrame,
    *,
    imputation: ImputationStrategy = "median",
    scaling: ScalerName = "standard",
    encoding: EncodingName = "onehot",
    knn_neighbors: int = 5,
    artifact_path: str | Path | None = None,
) -> tuple[pd.DataFrame, Pipeline]:
    """Fit on training data, return model-ready features and optionally save artifact."""
    pipeline = make_preprocessing_pipeline(
        data,
        imputation=imputation,
        scaling=scaling,
        encoding=encoding,
        knn_neighbors=knn_neighbors,
    )
    values = pipeline.fit_transform(data)
    transformed = _as_frame(values, pipeline, data.index)
    if artifact_path is not None:
        path = Path(artifact_path)
        path.parent.mkdir(parents=True, exist_ok=True)
        joblib.dump(pipeline, path)
    return transformed, pipeline


def transform_preprocessing(
    data: pd.DataFrame,
    pipeline_or_artifact: Pipeline | str | Path,
) -> pd.DataFrame:
    """Apply a fitted pipeline or load one from disk for inference-time use."""
    pipeline = (
        joblib.load(pipeline_or_artifact)
        if isinstance(pipeline_or_artifact, (str, Path))
        else pipeline_or_artifact
    )
    if not isinstance(pipeline, Pipeline):
        raise TypeError("Expected a fitted sklearn Pipeline or a joblib artifact path.")
    values = pipeline.transform(data)
    return _as_frame(values, pipeline, data.index)
