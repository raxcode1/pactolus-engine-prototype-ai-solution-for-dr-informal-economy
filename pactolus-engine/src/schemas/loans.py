"""Schemas for dynamic micro-loan assessment and repayment planning."""

from __future__ import annotations

from pydantic import BaseModel, Field


class LoanRequest(BaseModel):
    """Input model for a micro-loan funding request."""

    applicant_id: str = Field(..., min_length=1)
    requested_amount: float = Field(..., gt=0.0)
    income_cycle: str = Field(default="daily")
    monthly_cash_flow: float = Field(..., ge=0.0)
    current_debt: float = Field(default=0.0, ge=0.0)


class LoanQuote(BaseModel):
    """Output model containing a loan recommendation and payment schedule."""

    approved_amount: float
    estimated_daily_payment: float
    repayment_days: int
    recommended_cycle: str
    max_capacity: float
