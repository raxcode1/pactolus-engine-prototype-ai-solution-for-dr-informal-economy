"""Credit assessment API endpoints."""

from __future__ import annotations

from fastapi import APIRouter

from src.engines.credit_scoring.model import CreditScoringEngine, has_statement
from src.schemas.credit import AlternativeCreditInput

router = APIRouter()


@router.post("/assess")
def assess_credit(payload: AlternativeCreditInput) -> dict[str, object]:
    """Assess a borrower using alternative data and return a risk score."""
    engine = CreditScoringEngine()
    data = payload.model_dump()
    score = engine.predict_risk_score(data)
    explanation = engine.explain_score(data)
    return {
        "applicant_id": payload.applicant_id,
        "risk_score": score,
        "risk_band": "low" if score >= 680 else "medium" if score >= 500 else "high",
        "explainability": explanation,
        "statement_used": has_statement(data),
    }
