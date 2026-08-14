"""Background job API smoke tests."""

from __future__ import annotations

from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_credit_job_submission_endpoint() -> None:
    """The background job endpoint should accept payloads and return a task reference."""
    payload = {
        "applicant_id": "A-2002",
        "daily_cash_sales": 1200.0,
        "supplier_invoice_frequency": 20.0,
        "telco_topup_amount": 180.0,
        "utility_payment_history": 85.0,
        "foot_traffic_index": 72.0,
        "geo_latitude": 18.6,
        "geo_longitude": -69.8,
        "business_sector": "motoconcho",
        "income_cycle": "daily",
    }
    response = client.post("/api/v1/jobs/credit-score", json=payload)
    assert response.status_code == 200
    body = response.json()
    assert "task_id" in body
    assert body["status"] in {"queued", "completed", "accepted"}
