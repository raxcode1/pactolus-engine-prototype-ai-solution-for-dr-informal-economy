"""Fraud and anomaly analysis endpoints."""

from __future__ import annotations

from fastapi import APIRouter

from src.engines.fraud_detection.detector import FraudDetectionEngine

router = APIRouter()


@router.post("/analyze")
def analyze_fraud(
    cash_in: float,
    cash_out: float,
    supplier_spikes: int,
    transaction_volatility: float,
) -> dict[str, object]:
    """Analyze a transaction profile for suspicious anomalies."""
    engine = FraudDetectionEngine()
    alerts = engine.detect(
        cash_in=cash_in,
        cash_out=cash_out,
        supplier_spikes=supplier_spikes,
        transaction_volatility=transaction_volatility,
    )
    return {
        "risk_score": round(max((alert.score for alert in alerts), default=0.0), 3),
        "alerts": [
            {
                "alert_type": alert.alert_type,
                "score": alert.score,
                "explanation": alert.explanation,
            }
            for alert in alerts
        ],
    }
