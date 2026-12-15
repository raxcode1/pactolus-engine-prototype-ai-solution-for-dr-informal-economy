"""Service layer for credit assessment orchestration."""

from __future__ import annotations

from typing import Any

from src.engines.credit_scoring.model import CreditScoringEngine, has_statement


class CreditAssessmentService:
    """Coordinate credit scoring workflows and regulatory explanations."""

    def __init__(self) -> None:
        self.engine = CreditScoringEngine()

    def assess(self, data: dict[str, Any]) -> dict[str, Any]:
        """Run a synchronous credit assessment using the baseline engine."""
        score = self.engine.predict_risk_score(data)
        explanation = self.engine.explain_score(data)
        return {
            "applicant_id": data.get("applicant_id", "unknown"),
            "risk_score": score,
            "risk_band": "low" if score >= 680 else "medium" if score >= 500 else "high",
            "explainability": explanation,
            "statement_used": has_statement(data),
        }
