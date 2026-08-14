"""Fraud detection API smoke tests."""

from __future__ import annotations

from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_fraud_analyze_endpoint() -> None:
    """The fraud route should return alert metadata for suspicious activity."""
    response = client.post(
        "/api/v1/fraud/analyze",
        params={
            "cash_in": 500.0,
            "cash_out": 1100.0,
            "supplier_spikes": 4,
            "transaction_volatility": 0.88,
        },
    )
    assert response.status_code == 200
    body = response.json()
    assert "risk_score" in body
    assert "alerts" in body
    assert isinstance(body["alerts"], list)
