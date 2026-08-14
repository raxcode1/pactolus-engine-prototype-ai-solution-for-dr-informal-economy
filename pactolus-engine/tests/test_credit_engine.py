"""Tests for the credit scoring engine."""

from __future__ import annotations

from src.engines.credit_scoring.model import CreditScoringEngine


def test_predict_risk_score_returns_valid_range() -> None:
    """The engine should deliver a risk score within the expected bounds."""
    engine = CreditScoringEngine()
    score = engine.predict_risk_score(
        {
            "daily_cash_sales": 1500.0,
            "supplier_invoice_frequency": 30.0,
            "telco_topup_amount": 200.0,
            "utility_payment_history": 90.0,
            "foot_traffic_index": 80.0,
            "geo_latitude": 18.5,
            "geo_longitude": -69.9,
        }
    )
    assert 300 <= score <= 850


def test_explain_score_returns_feature_breakdown() -> None:
    """The explainability output should include a feature importance map."""
    engine = CreditScoringEngine()
    result = engine.explain_score(
        {
            "daily_cash_sales": 1500.0,
            "supplier_invoice_frequency": 30.0,
            "telco_topup_amount": 200.0,
            "utility_payment_history": 90.0,
            "foot_traffic_index": 80.0,
            "geo_latitude": 18.5,
            "geo_longitude": -69.9,
        }
    )
    assert "score" in result
    assert "feature_importance" in result
    assert isinstance(result["feature_importance"], dict)
