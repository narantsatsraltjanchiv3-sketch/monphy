# Model comparison (made by scripts/compare-models.ts)

852 training questions, 217 unseen test questions. "Hard" is the positive class. Threshold per model from 5-fold cross-validation (≥95% hard recall).

| Model | Threshold | Precision | Recall | F1 | ROC-AUC | Precision + A/B/C/D rule | Recall + rule | F1 + rule | P99 latency (ms, this Mac) |
|---|---|---|---|---|---|---|---|---|---|
| Logistic Regression (baseline) | 0.22 | 0.628 | 1.000 | 0.772 | 0.942 | 0.628 | 1.000 | 0.772 | 0.037 |
| Random Forest (300 trees) | 0.30 | 0.670 | 0.972 | 0.793 | 0.950 | 0.670 | 0.972 | 0.793 | 1.417 |
| Gradient-boosted trees, XGBoost-style (300 rounds) | 0.05 | 0.623 | 1.000 | 0.768 | 0.954 | 0.623 | 1.000 | 0.768 | 0.311 |
