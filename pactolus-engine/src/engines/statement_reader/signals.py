"""Turn parsed statement transactions into credit signals."""

from __future__ import annotations

import statistics
from dataclasses import dataclass
from datetime import timedelta

from src.engines.statement_reader.parser import ParsedStatement, StatementTransaction

# Deposits that are not earnings: borrowed money, money moved between the owner's own
# accounts, and reversals. Matched case-insensitively against the description.
NON_INCOME_KEYWORDS: tuple[str, ...] = (
    "loan",
    "prestamo",
    "préstamo",
    "own account",
    "cuenta propia",
    "reversal",
    "reverso",
    "refund",
)

MIN_DAYS_FOR_SCORING = 28
BALANCE_TOLERANCE = 0.01


@dataclass(frozen=True)
class StatementSignals:
    """Signals read from one statement. Money values are in the statement currency."""

    period_days: int
    transaction_count: int
    total_deposits: float
    total_withdrawals: float
    income_deposits: float
    excluded_deposits: float
    average_daily_income: float
    income_stability: float  # 0-100; 100 means every week brought in the same amount
    active_income_days_ratio: float  # share of days with at least one income deposit
    average_daily_net_flow: float
    lowest_balance: float
    days_below_zero: int
    balance_mismatches: int
    usable_for_scoring: bool


def is_income(transaction: StatementTransaction) -> bool:
    """A deposit counts as income unless its description marks it as borrowed or moved money."""
    if transaction.amount <= 0:
        return False
    text = transaction.description.lower()
    return not any(word in text for word in NON_INCOME_KEYWORDS)


def _count_balance_mismatches(statement: ParsedStatement) -> int:
    """Count lines whose balance is not the previous balance plus the amount."""
    mismatches = 0
    previous = statement.opening_balance
    for transaction in statement.transactions:
        if (
            previous is not None
            and abs(previous + transaction.amount - transaction.balance) > BALANCE_TOLERANCE
        ):
            mismatches += 1
        previous = transaction.balance
    if (
        statement.closing_balance is not None
        and abs(statement.transactions[-1].balance - statement.closing_balance) > BALANCE_TOLERANCE
    ):
        mismatches += 1
    return mismatches


def _weekly_income_stability(statement: ParsedStatement) -> float:
    """Return 100 * (1 - coefficient of variation) of income per full 7-day block, floored at 0."""
    days = (statement.period_end - statement.period_start).days + 1
    full_weeks = days // 7
    if full_weeks < 2:
        return 0.0
    totals = [0.0] * full_weeks
    for transaction in statement.transactions:
        if not is_income(transaction):
            continue
        week = (transaction.date - statement.period_start).days // 7
        if week < full_weeks:
            totals[week] += transaction.amount
    mean = statistics.fmean(totals)
    if mean <= 0:
        return 0.0
    cv = statistics.pstdev(totals) / mean
    return round(max(0.0, 1.0 - cv) * 100, 1)


def _days_below_zero(statement: ParsedStatement) -> int:
    """Count calendar days that ended with a negative balance."""
    end_of_day: dict[object, float] = {}
    for transaction in statement.transactions:
        end_of_day[transaction.date] = transaction.balance
    balance = statement.opening_balance if statement.opening_balance is not None else 0.0
    count = 0
    day = statement.period_start
    while day <= statement.period_end:
        balance = end_of_day.get(day, balance)
        if balance < 0:
            count += 1
        day += timedelta(days=1)
    return count


def compute_signals(statement: ParsedStatement) -> StatementSignals:
    """Summarise a statement into the signals the credit score can use."""
    transactions = statement.transactions
    period_days = (statement.period_end - statement.period_start).days + 1
    deposits = [t for t in transactions if t.amount > 0]
    withdrawals = [t for t in transactions if t.amount < 0]
    income = [t for t in deposits if is_income(t)]

    total_deposits = sum(t.amount for t in deposits)
    total_withdrawals = -sum(t.amount for t in withdrawals)
    income_total = sum(t.amount for t in income)
    balances = [t.balance for t in transactions]
    if statement.opening_balance is not None:
        balances.append(statement.opening_balance)

    mismatches = _count_balance_mismatches(statement)
    if mismatches:
        statement.warnings.append(
            f"The balances do not add up on {mismatches} line(s). "
            "The statement may be incomplete or edited."
        )
    if period_days < MIN_DAYS_FOR_SCORING:
        statement.warnings.append(
            f"The statement covers {period_days} days. At least {MIN_DAYS_FOR_SCORING} "
            "are needed to use it in the score."
        )
    if not income:
        statement.warnings.append("No income deposits were found.")

    return StatementSignals(
        period_days=period_days,
        transaction_count=len(transactions),
        total_deposits=round(total_deposits, 2),
        total_withdrawals=round(total_withdrawals, 2),
        income_deposits=round(income_total, 2),
        excluded_deposits=round(total_deposits - income_total, 2),
        average_daily_income=round(income_total / period_days, 2),
        income_stability=_weekly_income_stability(statement),
        active_income_days_ratio=round(len({t.date for t in income}) / period_days, 3),
        average_daily_net_flow=round((total_deposits - total_withdrawals) / period_days, 2),
        lowest_balance=round(min(balances), 2),
        days_below_zero=_days_below_zero(statement),
        balance_mismatches=mismatches,
        usable_for_scoring=mismatches == 0 and period_days >= MIN_DAYS_FOR_SCORING and bool(income),
    )
