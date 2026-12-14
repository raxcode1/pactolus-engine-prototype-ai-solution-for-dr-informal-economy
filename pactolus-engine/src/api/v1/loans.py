"""Micro-loan API endpoints."""

from __future__ import annotations

from fastapi import APIRouter

from src.engines.micro_loan.calculator import MicroLoanCalculator
from src.schemas.loans import LoanQuote, LoanRequest

router = APIRouter()


@router.post("/quote", response_model=LoanQuote)
def quote_loan(payload: LoanRequest) -> LoanQuote:
    """Return a micro-loan recommendation and payment plan."""
    engine = MicroLoanCalculator()
    plan = engine.calculate(
        requested_amount=payload.requested_amount,
        monthly_cash_flow=payload.monthly_cash_flow,
        income_cycle=payload.income_cycle,
        current_debt=payload.current_debt,
    )
    return LoanQuote(
        approved_amount=plan.approved_amount,
        estimated_daily_payment=plan.estimated_daily_payment,
        repayment_days=plan.repayment_days,
        recommended_cycle=plan.recommended_cycle,
        max_capacity=plan.max_capacity,
    )
