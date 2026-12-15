"""Read a text-based PDF bank statement and turn it into transactions.

Supported layout (the "Pactolus statement format", documented in docs/statement-format.md):

    Account holder: <name>
    Account number: <digits, may be masked>
    Currency: DOP
    Statement period: 2026-09-01 to 2026-11-30
    Opening balance: 18,450.00
    Date        Description                     Amount      Balance
    2026-09-01  Cash deposit - daily sales    4,210.00    22,660.00
    2026-09-02  Supplier payment             -6,800.00    15,860.00
    Closing balance: 15,860.00

Dates may be ISO (2026-09-01) or day/month/year (01/09/2026). Amounts are signed:
negative for withdrawals. Scanned statements (images, no text layer) are not supported.
"""

from __future__ import annotations

import io
import re
from dataclasses import dataclass, field
from datetime import date, datetime

from pypdf import PdfReader
from pypdf.errors import PdfReadError

MAX_PAGES = 20

_AMOUNT = r"-?(?:RD\$\s?)?\d{1,3}(?:,\d{3})*\.\d{2}|-?(?:RD\$\s?)?\d+\.\d{2}"
_DATE = r"\d{4}-\d{2}-\d{2}|\d{2}/\d{2}/\d{4}"

_TRANSACTION_LINE = re.compile(
    rf"^\s*(?P<date>{_DATE})\s+(?P<description>.+?)\s+(?P<amount>{_AMOUNT})\s+(?P<balance>{_AMOUNT})\s*$"
)
_PERIOD = re.compile(
    rf"statement period:\s*(?P<start>{_DATE})\s*(?:to|-|al|a)\s*(?P<end>{_DATE})", re.IGNORECASE
)
_OPENING = re.compile(rf"opening balance:\s*(?P<value>{_AMOUNT})", re.IGNORECASE)
_CLOSING = re.compile(rf"closing balance:\s*(?P<value>{_AMOUNT})", re.IGNORECASE)
_HOLDER = re.compile(r"account holder:\s*(?P<value>.+)$", re.IGNORECASE)
_ACCOUNT = re.compile(r"account number:\s*(?P<value>[\d*Xx\- ]+)$", re.IGNORECASE)
_CURRENCY = re.compile(r"currency:\s*(?P<value>[A-Z]{3})\b", re.IGNORECASE)


class StatementFormatError(ValueError):
    """The file could not be read as a supported statement. The message is safe to show users."""


@dataclass(frozen=True)
class StatementTransaction:
    """One line of the statement."""

    date: date
    description: str
    amount: float
    balance: float


@dataclass
class ParsedStatement:
    """Everything read from the statement, before any scoring."""

    transactions: list[StatementTransaction]
    period_start: date
    period_end: date
    opening_balance: float | None = None
    closing_balance: float | None = None
    account_holder: str | None = None
    account_last4: str | None = None
    currency: str = "DOP"
    warnings: list[str] = field(default_factory=list)


def _to_amount(raw: str) -> float:
    return float(raw.replace("RD$", "").replace(",", "").replace(" ", ""))


def _to_date(raw: str) -> date:
    if "-" in raw:
        return datetime.strptime(raw, "%Y-%m-%d").date()
    return datetime.strptime(raw, "%d/%m/%Y").date()  # DR convention: day first


def extract_pdf_text(pdf_bytes: bytes) -> str:
    """Return the text layer of a PDF held in memory. Nothing is written to disk."""
    if not pdf_bytes.startswith(b"%PDF-"):
        raise StatementFormatError("The file is not a PDF.")
    try:
        reader = PdfReader(io.BytesIO(pdf_bytes))
        if reader.is_encrypted:
            raise StatementFormatError("The PDF is password-protected. Upload an unlocked copy.")
        if len(reader.pages) > MAX_PAGES:
            raise StatementFormatError(f"The statement has more than {MAX_PAGES} pages.")
        text = "\n".join(page.extract_text() or "" for page in reader.pages)
    except StatementFormatError:
        raise
    except (PdfReadError, ValueError, KeyError, TypeError) as exc:
        raise StatementFormatError("The PDF could not be read. It may be damaged.") from exc
    if not text.strip():
        raise StatementFormatError(
            "No text was found in the PDF. Scanned statements are not supported yet."
        )
    return text


def parse_statement_text(text: str) -> ParsedStatement:
    """Parse statement text in the supported layout."""
    transactions: list[StatementTransaction] = []
    period: tuple[date, date] | None = None
    opening = closing = None
    holder = last4 = None
    currency = "DOP"

    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not line:
            continue
        if match := _TRANSACTION_LINE.match(line):
            try:
                transactions.append(
                    StatementTransaction(
                        date=_to_date(match["date"]),
                        description=" ".join(match["description"].split()),
                        amount=_to_amount(match["amount"]),
                        balance=_to_amount(match["balance"]),
                    )
                )
            except ValueError:
                continue  # an impossible date such as 2026-02-30; skip the line
        elif match := _PERIOD.search(line):
            try:
                period = (_to_date(match["start"]), _to_date(match["end"]))
            except ValueError:
                period = None
        elif match := _OPENING.search(line):
            opening = _to_amount(match["value"])
        elif match := _CLOSING.search(line):
            closing = _to_amount(match["value"])
        elif match := _HOLDER.search(line):
            holder = match["value"].strip()[:80]
        elif match := _ACCOUNT.search(line):
            digits = re.sub(r"\D", "", match["value"])
            last4 = digits[-4:] if len(digits) >= 4 else None
        elif match := _CURRENCY.search(line):
            currency = match["value"].upper()

    if not transactions:
        raise StatementFormatError(
            "No transactions were found. This statement layout is not supported yet."
        )

    transactions.sort(key=lambda t: t.date)  # stable: keeps same-day order
    warnings: list[str] = []
    if period is None:
        period = (transactions[0].date, transactions[-1].date)
        warnings.append(
            "No statement period was found, so the dates of the first and last "
            "transactions were used."
        )
    elif period[1] < period[0]:
        raise StatementFormatError("The statement period ends before it starts.")

    outside = [t for t in transactions if not period[0] <= t.date <= period[1]]
    if outside:
        warnings.append(
            f"{len(outside)} transaction(s) fall outside the statement period and were ignored."
        )
        transactions = [t for t in transactions if period[0] <= t.date <= period[1]]
        if not transactions:
            raise StatementFormatError("No transactions fall inside the statement period.")

    return ParsedStatement(
        transactions=transactions,
        period_start=period[0],
        period_end=period[1],
        opening_balance=opening,
        closing_balance=closing,
        account_holder=holder,
        account_last4=last4,
        currency=currency,
        warnings=warnings,
    )
