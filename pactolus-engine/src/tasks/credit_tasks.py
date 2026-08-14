"""Background tasks for credit scoring and risk computation."""

from __future__ import annotations

from typing import Any

from src.core.celery_app import celery_app
from src.engines.credit_scoring.model import CreditScoringEngine


@celery_app.task(name="process_credit_score")
def process_credit_score(payload: dict[str, Any]) -> dict[str, Any]:
    """Compute a credit risk score and explainability payload asynchronously."""
    engine = CreditScoringEngine()
    score = engine.predict_risk_score(payload)
    explanation = engine.explain_score(payload)
    return {
        "applicant_id": payload.get("applicant_id", "unknown"),
        "risk_score": score,
        "risk_band": "low" if score >= 680 else "medium" if score >= 500 else "high",
        "explainability": explanation,
    }
