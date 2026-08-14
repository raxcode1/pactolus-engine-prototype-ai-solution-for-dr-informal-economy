"""Behavioral anomaly and fraud detection heuristics."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class FraudAlert:
    """Single anomaly alert emitted by the detection engine."""

    alert_type: str
    score: float
    explanation: str


class FraudDetectionEngine:
    """A lightweight anomaly detector for transactional irregularities."""

    def detect(self, cash_in: float, cash_out: float, supplier_spikes: int, transaction_volatility: float) -> list[FraudAlert]:
        """Flag suspicious transaction patterns using rule-based scoring."""
        alerts: list[FraudAlert] = []
        if cash_out > cash_in * 1.6:
            alerts.append(
                FraudAlert(
                    alert_type="cash_out_anomaly",
                    score=0.87,
                    explanation="Cash-out volume significantly exceeds cash-in patterns.",
                )
            )
        if supplier_spikes > 3:
            alerts.append(
                FraudAlert(
                    alert_type="phantom_supplier_invoice",
                    score=0.81,
                    explanation="Unusual supplier invoice spikes detected across short interval.",
                )
            )
        if transaction_volatility > 0.75:
            alerts.append(
                FraudAlert(
                    alert_type="wash_trading_signal",
                    score=0.79,
                    explanation="High transaction volatility suggests coordinated round-tripping.",
                )
            )
        return alerts
