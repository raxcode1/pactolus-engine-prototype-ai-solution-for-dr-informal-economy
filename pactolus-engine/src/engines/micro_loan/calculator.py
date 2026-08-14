"""Micro-loan amount and repayment calculator."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class LoanPlan:
    """Repayment schedule and eligible funding plan."""

    approved_amount: float
    estimated_daily_payment: float
    repayment_days: int
    recommended_cycle: str
    max_capacity: float


class MicroLoanCalculator:
    """Compute a conservative loan plan using daily cash-flow capacity."""

    def calculate(self, requested_amount: float, monthly_cash_flow: float, income_cycle: str) -> LoanPlan:
        """Recommend a safe loan amount and repayment rhythm."""
        cycle_factor = {"daily": 1.0, "weekly": 7.0, "monthly": 30.0}.get(income_cycle.lower(), 1.0)
        capacity = max(0.0, monthly_cash_flow / max(cycle_factor, 1.0))
        approved_amount = min(requested_amount, max(100.0, capacity * 2.5))
        repayment_days = max(7, int((approved_amount / max(capacity, 1.0)) * 1.8))
        daily_payment = approved_amount / max(repayment_days, 1)
        return LoanPlan(
            approved_amount=round(approved_amount, 2),
            estimated_daily_payment=round(daily_payment, 2),
            repayment_days=repayment_days,
            recommended_cycle=income_cycle.lower(),
            max_capacity=round(capacity, 2),
        )
