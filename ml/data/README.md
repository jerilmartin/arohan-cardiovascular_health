# ML Datasets

Store raw and processed cardiovascular datasets here.
Do not commit large or sensitive clinical datasets to Git.

## Candidate Datasets for EDA (To Be Sourced)
- **UCI Heart Disease** (Cleveland / Hungarian / Switzerland)
- **Framingham Heart Study** (10-year CHD risk)
- **Kaggle Cardiovascular Disease Dataset**

Place sourced CSVs in `ml/data/raw/`. Fit the preprocessing pipeline from the
repository root with:

```bash
python -m ml.preprocessing.run_preprocessing \
  ml/data/raw/your_dataset.csv \
  ml/data/processed/your_dataset.csv \
  --artifact ml/models/preprocessor.joblib
```

Choose `--imputation knn` for KNN imputation, `--scaling robust` for robust
scaling, or `--encoding ordinal` for ordinal categorical encoding. The default
is median imputation, standard scaling, and one-hot encoding. The fitted
artifact stores the learned imputation values, encoder categories, and scaler
parameters for reuse at inference. Do not commit large or sensitive clinical
datasets or generated model artifacts to Git.

Inference code can apply the saved preprocessing decisions without refitting:

```python
from ml.preprocessing.pipeline import transform_preprocessing

model_features = transform_preprocessing(
    incoming_records,
    "ml/models/preprocessor.joblib",
)
```
