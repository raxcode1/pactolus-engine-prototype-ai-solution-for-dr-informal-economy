"""API smoke tests for Pactolus Engine AI."""

from __future__ import annotations

from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_health_endpoint() -> None:
    """The health endpoint should be accessible."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_credit_assess_endpoint() -> None:
    """The assessment route should validate input and reply with score metadata."""
    payload = {
        "applicant_id": "A-1001",
        "daily_cash_sales": 1500.0,
        "supplier_invoice_frequency": 30.0,
        "telco_topup_amount": 250.0,
        "utility_payment_history": 90.0,
        "foot_traffic_index": 78.0,
        "geo_latitude": 18.5,
        "geo_longitude": -69.9,
        "business_sector": "colmado",
        "income_cycle": "daily",
    }
    response = client.post("/api/v1/credit/assess", json=payload)
    assert response.status_code == 200
    body = response.json()
    assert body["applicant_id"] == "A-1001"
    assert 300 <= body["risk_score"] <= 850
    assert "explainability" in body
