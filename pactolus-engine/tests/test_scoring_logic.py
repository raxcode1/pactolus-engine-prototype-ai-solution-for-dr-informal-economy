"""Business-logic tests: the score and the loan plan must move the right way."""

from __future__ import annotations

import pytest
from src.engines.credit_scoring.model import CreditScoringEngine
from src.engines.micro_loan.calculator import MicroLoanCalculator

BASE = {
    "daily_cash_sales": 1500.0,
    "supplier_invoice_frequency": 30.0,
    "telco_topup_amount": 250.0,
    "utility_payment_history": 90.0,
    "foot_traffic_index": 78.0,
    "geo_latitude": 18.5,
    "geo_longitude": -69.9,
}


@pytest.mark.parametrize(
    "feature",
    [
        "daily_cash_sales",
        "supplier_invoice_frequency",
        "telco_topup_amount",
        "utility_payment_history",
        "foot_traffic_index",
    ],
)
def test_better_signal_never_lowers_score(feature: str) -> None:
    """Improving any single signal must not reduce the credit score."""
    engine = CreditScoringEngine()
    worse = dict(BASE, **{feature: BASE[feature] * 0.5})
    better = dict(BASE, **{feature: BASE[feature] * 1.5})
    assert engine.predict_risk_score(better) >= engine.predict_risk_score(worse)


def test_strong_profile_beats_weak_profile() -> None:
    """A clearly stronger borrower should get a clearly higher score."""
    engine = CreditScoringEngine()
    strong = dict(BASE, daily_cash_sales=2200, utility_payment_history=96, foot_traffic_index=85)
    weak = dict(BASE, daily_cash_sales=400, utility_payment_history=30, foot_traffic_index=20)
    assert engine.predict_risk_score(strong) > engine.predict_risk_score(weak) + 50


def test_feature_importance_sums_to_one() -> None:
    """Explanation shares should add up to the whole score."""
    shares = CreditScoringEngine().explain_score(BASE)["feature_importance"]
    assert isinstance(shares, dict)
    assert sum(shares.values()) == pytest.approx(1.0, abs=1e-3)


def test_daily_payment_fits_daily_cash_flow() -> None:
    """The daily payment must stay within a safe share of daily income."""
    plan = MicroLoanCalculator().calculate(50_000, monthly_cash_flow=30_000, income_cycle="daily")
    daily_income = 30_000 / 30
    assert 0 < plan.estimated_daily_payment <= daily_income * 0.30 + 0.01


def test_existing_debt_reduces_capacity() -> None:
    """More current debt means less room for a new loan."""
    calc = MicroLoanCalculator()
    free = calc.calculate(50_000, 30_000, "daily", current_debt=0)
    indebted = calc.calculate(50_000, 30_000, "daily", current_debt=20_000)
    assert indebted.max_capacity < free.max_capacity
    assert indebted.approved_amount <= free.approved_amount
