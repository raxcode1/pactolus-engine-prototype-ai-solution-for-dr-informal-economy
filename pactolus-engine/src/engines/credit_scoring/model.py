"""Baseline credit scoring engine with explainability outputs."""

from __future__ import annotations

from collections.abc import Mapping

from src.engines.credit_scoring.features import build_feature_vector


class CreditScoringEngine:
    """A mock baseline score engine for alternative credit decisions.

    The engine produces a score in the range 300-850 using a deterministic,
    transparent heuristic that simulates a production-style risk assessment.
    """

    def predict_risk_score(self, data: Mapping[str, object]) -> int:
        """Return a credit score for a borrower using informal economic signals."""
        features = build_feature_vector(data)
        weighted_score = (
            features["daily_cash_sales"] * 0.35
            + features["supplier_invoice_frequency"] * 0.20
            + features["telco_topup_amount"] * 0.12
            + features["utility_payment_history"] * 0.18
            + features["foot_traffic_index"] * 0.15
            + max(0.0, 50.0 - abs(features["geo_latitude"])) * 0.02
        )
        normalized_score = max(300, min(850, int(680 - weighted_score * 0.35 + 140)))
        return normalized_score

    def explain_score(self, data: Mapping[str, object]) -> dict[str, dict[str, float] | int]:
        """Return feature attribution values approximating SHAP-style explanation."""
        features = build_feature_vector(data)
        contributions = {
            "daily_cash_sales": features["daily_cash_sales"] * 0.35,
            "supplier_invoice_frequency": features["supplier_invoice_frequency"] * 0.20,
            "telco_topup_amount": features["telco_topup_amount"] * 0.12,
            "utility_payment_history": features["utility_payment_history"] * 0.18,
            "foot_traffic_index": features["foot_traffic_index"] * 0.15,
            "geo_latitude": max(0.0, 50.0 - abs(features["geo_latitude"])) * 0.02,
        }
        total = sum(contributions.values()) or 1.0
        normalized = {key: float(value / total) for key, value in contributions.items()}
        return {
            "score": self.predict_risk_score(data),
            "feature_importance": normalized,
        }
