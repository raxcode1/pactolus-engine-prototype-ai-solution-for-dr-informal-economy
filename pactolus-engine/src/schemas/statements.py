"""Schemas for bank statement analysis."""

from __future__ import annotations

from datetime import date

from pydantic import BaseModel, Field


class StatementTransactionOut(BaseModel):
    """One statement line as read from the file."""

    date: date
    description: str
    amount: float
    balance: float
    counts_as_income: bool


class StatementSignalsOut(BaseModel):
    """Signals read from the statement. Money values are in the statement currency."""

    period_days: int
    transaction_count: int
    total_deposits: float
    total_withdrawals: float
    income_deposits: float
    excluded_deposits: float
    average_daily_income: float
    income_stability: float = Field(
        ..., description="0-100. 100 means every week brought in the same amount."
    )
    active_income_days_ratio: float
    average_daily_net_flow: float
    lowest_balance: float
    days_below_zero: int
    balance_mismatches: int
    usable_for_scoring: bool


class StatementAnalysis(BaseModel):
    """What the statement reader found. Nothing from the file is stored."""

    account_holder: str | None
    account_last4: str | None
    currency: str
    period_start: date
    period_end: date
    opening_balance: float | None
    closing_balance: float | None
    signals: StatementSignalsOut
    warnings: list[str]
    transactions: list[StatementTransactionOut]


class StatementScoreInput(BaseModel):
    """The statement signals the credit score uses, sent back with an assessment."""

    average_daily_income: float = Field(
        ..., ge=0.0, description="Income deposits per day, from the statement."
    )
    income_stability: float = Field(
        ..., ge=0.0, le=100.0, description="Week-to-week income steadiness, 0-100."
    )
