"""Feature engineering utilities for credit scoring."""

from __future__ import annotations

from collections.abc import Mapping


def _to_float(value: object, default: float = 0.0) -> float:
    """Safely coerce supported scalar values into a float."""
    if value is None:
        return default
    if isinstance(value, bool):
        return float(int(value))
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, str):
        try:
            return float(value)
        except ValueError:
            return default
    return default


def build_feature_vector(data: Mapping[str, object]) -> dict[str, float]:
    """Transform informal borrower data into a simple numeric feature map.

    When ``data["statement"]`` holds bank statement signals, two verified features are added.
    """
    statement = data.get("statement")
    verified: dict[str, float] = {}
    if isinstance(statement, Mapping):
        verified = {
            "statement_daily_income": _to_float(statement.get("average_daily_income", 0.0)),
            "statement_income_stability": _to_float(statement.get("income_stability", 0.0)),
        }
    return verified | {
        "daily_cash_sales": _to_float(data.get("daily_cash_sales", 0.0)),
        "supplier_invoice_frequency": _to_float(data.get("supplier_invoice_frequency", 0.0)),
        "telco_topup_amount": _to_float(data.get("telco_topup_amount", 0.0)),
        "utility_payment_history": _to_float(data.get("utility_payment_history", 0.0)),
        "foot_traffic_index": _to_float(data.get("foot_traffic_index", 0.0)),
        "geo_latitude": _to_float(data.get("geo_latitude", 0.0)),
        "geo_longitude": _to_float(data.get("geo_longitude", 0.0)),
    }
