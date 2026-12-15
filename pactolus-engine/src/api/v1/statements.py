"""Bank statement upload and analysis endpoints."""

from __future__ import annotations

from dataclasses import asdict
from typing import Annotated

from fastapi import APIRouter, File, HTTPException, UploadFile

from src.engines.statement_reader import (
    StatementFormatError,
    compute_signals,
    extract_pdf_text,
    parse_statement_text,
)
from src.engines.statement_reader.signals import is_income
from src.schemas.statements import (
    StatementAnalysis,
    StatementSignalsOut,
    StatementTransactionOut,
)

router = APIRouter()

# Text statements are small (the 3-month sample is about 12 KB). Starlette keeps uploads of up
# to 1 MB in memory, so with this limit an accepted file never touches the disk.
MAX_UPLOAD_BYTES = 1024 * 1024


@router.post("/analyze", response_model=StatementAnalysis)
async def analyze_statement(
    file: Annotated[UploadFile, File(description="Text-based PDF statement.")],
) -> StatementAnalysis:
    """Read a PDF statement in memory and return the income signals found in it.

    The file is read in memory and is not saved anywhere.
    """
    content = await file.read(MAX_UPLOAD_BYTES + 1)
    await file.close()
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=413,
            detail="The file is larger than 1 MB.",
        )
    if not content:
        raise HTTPException(status_code=422, detail="The file is empty.")

    try:
        parsed = parse_statement_text(extract_pdf_text(content))
    except StatementFormatError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    signals = compute_signals(parsed)
    return StatementAnalysis(
        account_holder=parsed.account_holder,
        account_last4=parsed.account_last4,
        currency=parsed.currency,
        period_start=parsed.period_start,
        period_end=parsed.period_end,
        opening_balance=parsed.opening_balance,
        closing_balance=parsed.closing_balance,
        signals=StatementSignalsOut(**asdict(signals)),
        warnings=parsed.warnings,
        transactions=[
            StatementTransactionOut(**asdict(t), counts_as_income=is_income(t))
            for t in parsed.transactions
        ],
    )
