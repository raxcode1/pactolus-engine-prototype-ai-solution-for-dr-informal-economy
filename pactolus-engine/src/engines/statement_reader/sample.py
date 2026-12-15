"""Made-up demo statements in the supported format.

The bank, the business and every number here are invented. They are used for the
public demo file and for tests, so nobody needs to upload a real statement.
"""

from __future__ import annotations

import random
from datetime import date, timedelta

from src.engines.statement_reader.pdf_writer import build_text_pdf

BANK_NAME = "DEMO CARIBBEAN BANK (fictional)"
COLUMN_HEADER = f"{'Date':<12}{'Description':<36}{'Amount':>14}{'Balance':>14}"


def _money(value: float) -> str:
    return f"{value:,.2f}"


def _row(day: date, description: str, amount: float, balance: float) -> str:
    return f"{day.isoformat():<12}{description[:34]:<36}{_money(amount):>14}{_money(balance):>14}"


def sample_transactions(
    start: date = date(2026, 9, 1),
    days: int = 91,
    pattern: str = "steady",
    seed: int = 7,
    opening_balance: float = 18_450.00,
) -> list[tuple[date, str, float]]:
    """Return (date, description, amount) rows for a made-up colmado.

    ``pattern`` is "steady" (sales six days a week) or "irregular" (few, uneven deposits).
    """
    rng = random.Random(seed)
    rows: list[tuple[date, str, float]] = []
    for offset in range(days):
        day = start + timedelta(days=offset)
        weekday = day.weekday()  # Monday is 0
        if pattern == "steady":
            if weekday != 6:
                rows.append(
                    (day, "Cash deposit - daily sales", round(rng.uniform(1_800, 3_000), 2))
                )
        elif rng.random() < 0.12:
            rows.append((day, "Cash deposit - sales", round(rng.uniform(2_000, 12_000), 2)))
        if weekday == 0:
            rows.append(
                (day, "Supplier payment - groceries", -round(rng.uniform(7_000, 10_000), 2))
            )
        if weekday == 3 and pattern == "steady":
            rows.append(
                (day, "Mobile wallet transfer received", round(rng.uniform(1_000, 2_000), 2))
            )
        if day.day == 5:
            rows.append((day, "Rent - store premises", -10_000.00))
        if day.day == 10:
            rows.append((day, "Electricity bill", -round(rng.uniform(2_800, 3_600), 2)))
        if day.day == 15:
            rows.append((day, "Phone top-up", -500.00))
        if day.day == 20 and day.month == start.month:
            rows.append((day, "Loan disbursement - microcredit", 25_000.00))
        if day.day == 28:
            rows.append((day, "Cash withdrawal - household", -round(rng.uniform(6_000, 9_000), 2)))
    return rows


def sample_statement_lines(
    pattern: str = "steady",
    days: int = 91,
    tamper_line: int | None = None,
) -> list[str]:
    """Return the statement as text lines. ``tamper_line`` alters one balance, for tests."""
    start = date(2026, 9, 1)
    end = start + timedelta(days=days - 1)
    opening = 18_450.00
    rows = sample_transactions(start=start, days=days, pattern=pattern)

    lines = [
        BANK_NAME,
        "Account statement - SAMPLE DATA FOR DEMONSTRATION ONLY",
        "",
        "Account holder: Colmado La Esquina (sample)",
        "Account number: ****4821",
        "Currency: DOP",
        f"Statement period: {start.isoformat()} to {end.isoformat()}",
        f"Opening balance: {_money(opening)}",
        "",
        COLUMN_HEADER,
    ]
    balance = opening
    for index, (day, description, amount) in enumerate(rows):
        balance = round(balance + amount, 2)
        shown = balance + 1_000 if index == tamper_line else balance
        lines.append(_row(day, description, amount, shown))
    lines += ["", f"Closing balance: {_money(balance)}", "", "This document is fictional."]
    return lines


def build_sample_statement_pdf(
    pattern: str = "steady",
    days: int = 91,
    tamper_line: int | None = None,
) -> bytes:
    """Return a made-up statement as PDF bytes."""
    return build_text_pdf(
        sample_statement_lines(pattern=pattern, days=days, tamper_line=tamper_line)
    )
