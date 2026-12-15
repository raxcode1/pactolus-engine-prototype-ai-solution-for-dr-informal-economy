"""Baseline credit scoring engine with explainability outputs."""

from __future__ import annotations

from collections.abc import Mapping

from src.engines.credit_scoring.features import build_feature_vector

SCORE_MIN = 300
SCORE_MAX = 850

# Each signal is scaled to 0..1 against a reference cap, then weighted.
# A higher value on any signal can only raise the score (monotonic by design).
FEATURE_CAPS: dict[str, float] = {
    "daily_cash_sales": 3000.0,
    "statement_daily_income": 3000.0,
    "statement_income_stability": 100.0,
    "supplier_invoice_frequency": 60.0,
    "telco_topup_amount": 500.0,
    "utility_payment_history": 100.0,
    "foot_traffic_index": 100.0,
}

FEATURE_WEIGHTS: dict[str, float] = {
    "daily_cash_sales": 0.30,
    "utility_payment_history": 0.25,
    "supplier_invoice_frequency": 0.20,
    "foot_traffic_index": 0.15,
    "telco_topup_amount": 0.10,
}

# Used instead when a bank statement is attached. Income read from the statement is
# verified, so it takes part of the weight of the self-reported signals. Still sums to 1.
FEATURE_WEIGHTS_WITH_STATEMENT: dict[str, float] = {
    "daily_cash_sales": 0.20,
    "utility_payment_history": 0.20,
    "supplier_invoice_frequency": 0.15,
    "statement_daily_income": 0.15,
    "foot_traffic_index": 0.12,
    "statement_income_stability": 0.10,
    "telco_topup_amount": 0.08,
}


def has_statement(data: Mapping[str, object]) -> bool:
    """True when the input carries bank statement signals."""
    return isinstance(data.get("statement"), Mapping)


class CreditScoringEngine:
    """A transparent, rule-based baseline score for alternative credit decisions.

    Produces a score in the 300-850 range. It is a heuristic baseline, not a
    trained model, so every point of the score can be traced to an input.
    """

    def _contributions(self, data: Mapping[str, object]) -> dict[str, float]:
        """Return each signal's weighted, normalized contribution (0..weight)."""
        features = build_feature_vector(data)
        weights = FEATURE_WEIGHTS_WITH_STATEMENT if has_statement(data) else FEATURE_WEIGHTS
        contributions: dict[str, float] = {}
        for name, weight in weights.items():
            scaled = min(max(features[name] / FEATURE_CAPS[name], 0.0), 1.0)
            contributions[name] = scaled * weight
        return contributions

    def predict_risk_score(self, data: Mapping[str, object]) -> int:
        """Return a credit score for a borrower using informal economic signals."""
        strength = sum(self._contributions(data).values())  # 0..1
        return round(SCORE_MIN + strength * (SCORE_MAX - SCORE_MIN))

    def explain_score(self, data: Mapping[str, object]) -> dict[str, dict[str, float] | int]:
        """Return the score and each signal's share of it."""
        contributions = self._contributions(data)
        total = sum(contributions.values()) or 1.0
        return {
            "score": self.predict_risk_score(data),
            "feature_importance": {k: round(v / total, 4) for k, v in contributions.items()},
        }
