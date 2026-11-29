"""Command-line entry point for fitting preprocessing on a CSV dataset."""

from __future__ import annotations

import argparse
from pathlib import Path

import pandas as pd

from ml.preprocessing.pipeline import fit_preprocessing


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input_csv", type=Path, help="Input CSV file")
    parser.add_argument("output_csv", type=Path, help="Path for transformed CSV output")
    parser.add_argument(
        "--artifact",
        type=Path,
        default=Path("ml/models/preprocessor.joblib"),
        help="Fitted preprocessing artifact (default: ml/models/preprocessor.joblib)",
    )
    parser.add_argument("--imputation", choices=("median", "knn"), default="median")
    parser.add_argument("--scaling", choices=("standard", "robust"), default="standard")
    parser.add_argument("--encoding", choices=("onehot", "ordinal"), default="onehot")
    parser.add_argument("--knn-neighbors", type=int, default=5)
    args = parser.parse_args()

    raw_data = pd.read_csv(args.input_csv)
    transformed, _ = fit_preprocessing(
        raw_data,
        imputation=args.imputation,
        scaling=args.scaling,
        encoding=args.encoding,
        knn_neighbors=args.knn_neighbors,
        artifact_path=args.artifact,
    )
    args.output_csv.parent.mkdir(parents=True, exist_ok=True)
    transformed.to_csv(args.output_csv, index=False)
    print(f"Saved {len(transformed)} rows and {len(transformed.columns)} features to {args.output_csv}")
    print(f"Saved fitted preprocessing artifact to {args.artifact}")


if __name__ == "__main__":
    main()
