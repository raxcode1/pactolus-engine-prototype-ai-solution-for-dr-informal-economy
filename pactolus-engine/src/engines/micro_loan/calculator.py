"""Micro-loan amount and repayment calculator."""

from __future__ import annotations

import math
from dataclasses import dataclass

DAYS_PER_MONTH = 30
# Share of daily cash flow that can safely go to loan repayment.
AFFORDABILITY_RATIO = 0.30
# Longest repayment term offered, in days.
MAX_TERM_DAYS = 180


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

    def calculate(
        self,
        requested_amount: float,
        monthly_cash_flow: float,
        income_cycle: str,
        current_debt: float = 0.0,
    ) -> LoanPlan:
        """Recommend a safe loan amount and repayment rhythm.

        `max_capacity` is the largest daily payment the borrower can afford:
        a fixed share of daily cash flow, minus what existing debt already takes.
        """
        daily_cash_flow = max(0.0, monthly_cash_flow) / DAYS_PER_MONTH
        debt_daily_service = max(0.0, current_debt) / MAX_TERM_DAYS
        capacity = max(0.0, daily_cash_flow * AFFORDABILITY_RATIO - debt_daily_service)

        approved_amount = min(requested_amount, capacity * MAX_TERM_DAYS)
        if approved_amount <= 0 or capacity <= 0:
            return LoanPlan(0.0, 0.0, 0, income_cycle.lower(), round(capacity, 2))

        repayment_days = max(7, math.ceil(approved_amount / capacity))
        daily_payment = approved_amount / repayment_days
        return LoanPlan(
            approved_amount=round(approved_amount, 2),
            estimated_daily_payment=round(daily_payment, 2),
            repayment_days=repayment_days,
            recommended_cycle=income_cycle.lower(),
            max_capacity=round(capacity, 2),
        )
