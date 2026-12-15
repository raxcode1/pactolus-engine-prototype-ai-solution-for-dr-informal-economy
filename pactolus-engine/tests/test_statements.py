"""Bank statement reader: parsing, signals, the upload endpoint and the score."""

from __future__ import annotations

from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from src.engines.credit_scoring.model import (
    FEATURE_WEIGHTS,
    FEATURE_WEIGHTS_WITH_STATEMENT,
    CreditScoringEngine,
)
from src.engines.statement_reader import (
    StatementFormatError,
    compute_signals,
    extract_pdf_text,
    parse_statement_text,
)
from src.engines.statement_reader.pdf_writer import build_text_pdf
from src.engines.statement_reader.sample import build_sample_statement_pdf
from src.main import app

client = TestClient(app)

FORM = {
    "applicant_id": "A-1001",
    "daily_cash_sales": 1500.0,
    "supplier_invoice_frequency": 30.0,
    "telco_topup_amount": 250.0,
    "utility_payment_history": 90.0,
    "foot_traffic_index": 78.0,
    "geo_latitude": 18.5,
    "geo_longitude": -69.9,
    "business_sector": "colmado",
    "income_cycle": "daily",
}


def _read(pdf: bytes):  # type: ignore[no-untyped-def]
    statement = parse_statement_text(extract_pdf_text(pdf))
    return statement, compute_signals(statement)


def test_sample_statement_is_read_in_full() -> None:
    statement, signals = _read(build_sample_statement_pdf())
    assert statement.account_last4 == "4821"
    assert statement.currency == "DOP"
    assert (statement.period_end - statement.period_start).days + 1 == 91
    assert signals.balance_mismatches == 0
    assert signals.usable_for_scoring
    assert statement.closing_balance == pytest.approx(statement.transactions[-1].balance)
    assert statement.warnings == []


def test_loan_disbursement_is_not_counted_as_income() -> None:
    _, signals = _read(build_sample_statement_pdf())
    assert signals.excluded_deposits == pytest.approx(25_000.00)
    assert signals.income_deposits == pytest.approx(signals.total_deposits - 25_000.00)
    assert signals.average_daily_income == pytest.approx(signals.income_deposits / 91, abs=0.01)


def test_steady_income_scores_as_steadier_than_irregular_income() -> None:
    _, steady = _read(build_sample_statement_pdf("steady"))
    _, irregular = _read(build_sample_statement_pdf("irregular"))
    assert steady.income_stability > 80
    assert irregular.income_stability < steady.income_stability - 30
    assert irregular.active_income_days_ratio < steady.active_income_days_ratio
    assert irregular.days_below_zero > 0 == steady.days_below_zero


def test_edited_balance_is_caught() -> None:
    statement, signals = _read(build_sample_statement_pdf(tamper_line=10))
    assert signals.balance_mismatches > 0
    assert not signals.usable_for_scoring
    assert any("do not add up" in warning for warning in statement.warnings)


def test_short_statement_is_not_used_for_scoring() -> None:
    statement, signals = _read(build_sample_statement_pdf(days=14))
    assert not signals.usable_for_scoring
    assert any("At least 28" in warning for warning in statement.warnings)


def test_day_first_dates_and_currency_prefix_are_read() -> None:
    text = (
        "Statement period: 01/10/2026 to 31/10/2026\n"
        "Opening balance: 1,000.00\n"
        "02/10/2026  Venta del dia   RD$2,500.00   3,500.00\n"
        "15/10/2026  Pago suplidor   -1,200.00   2,300.00\n"
    )
    statement = parse_statement_text(text)
    assert [t.date.day for t in statement.transactions] == [2, 15]
    assert statement.transactions[0].amount == 2500.00
    assert compute_signals(statement).balance_mismatches == 0


def test_text_without_transactions_is_rejected() -> None:
    with pytest.raises(StatementFormatError, match="No transactions"):
        parse_statement_text("Hello\nThis is not a statement")


def test_pdf_without_text_is_rejected_as_scanned() -> None:
    with pytest.raises(StatementFormatError, match="Scanned"):
        extract_pdf_text(build_text_pdf([]))


# --- Upload endpoint ---------------------------------------------------------


def _upload(content: bytes, name: str = "statement.pdf", kind: str = "application/pdf"):  # type: ignore[no-untyped-def]
    return client.post("/api/v1/statements/analyze", files={"file": (name, content, kind)})


def test_upload_returns_signals_and_transactions() -> None:
    response = _upload(build_sample_statement_pdf())
    assert response.status_code == 200
    body = response.json()
    assert body["account_last4"] == "4821"
    assert body["signals"]["usable_for_scoring"] is True
    assert body["signals"]["transaction_count"] == len(body["transactions"])
    loan = [t for t in body["transactions"] if "Loan" in t["description"]]
    assert loan and loan[0]["counts_as_income"] is False


@pytest.mark.parametrize(
    ("content", "status", "message"),
    [
        (b"", 422, "empty"),
        (b"just some text", 422, "not a PDF"),
        (b"%PDF-1.4 broken", 422, "could not be read"),
    ],
)
def test_upload_rejects_bad_files(content: bytes, status: int, message: str) -> None:
    response = _upload(content)
    assert response.status_code == status
    assert message in response.json()["detail"]


def test_upload_rejects_large_files() -> None:
    response = _upload(b"%PDF-" + b"0" * (1024 * 1024))
    assert response.status_code == 413


# --- Credit score ------------------------------------------------------------


def test_both_weight_tables_sum_to_one() -> None:
    assert sum(FEATURE_WEIGHTS.values()) == pytest.approx(1.0)
    assert sum(FEATURE_WEIGHTS_WITH_STATEMENT.values()) == pytest.approx(1.0)


def test_form_only_score_is_unchanged_by_the_new_field() -> None:
    engine = CreditScoringEngine()
    assert engine.predict_risk_score(dict(FORM, statement=None)) == engine.predict_risk_score(FORM)


@pytest.mark.parametrize("signal", ["average_daily_income", "income_stability"])
def test_better_statement_signal_never_lowers_score(signal: str) -> None:
    engine = CreditScoringEngine()
    base = {"average_daily_income": 1500.0, "income_stability": 60.0}
    worse = dict(FORM, statement=dict(base, **{signal: base[signal] * 0.5}))
    better = dict(FORM, statement=dict(base, **{signal: base[signal] * 1.5}))
    assert engine.predict_risk_score(better) >= engine.predict_risk_score(worse)


def test_assess_uses_statement_from_upload() -> None:
    signals = _upload(build_sample_statement_pdf()).json()["signals"]
    payload = dict(
        FORM,
        statement={
            "average_daily_income": signals["average_daily_income"],
            "income_stability": signals["income_stability"],
        },
    )
    response = client.post("/api/v1/credit/assess", json=payload)
    assert response.status_code == 200
    body = response.json()
    assert body["statement_used"] is True
    shares = body["explainability"]["feature_importance"]
    assert "statement_daily_income" in shares
    assert sum(shares.values()) == pytest.approx(1.0, abs=1e-3)

    form_only = client.post("/api/v1/credit/assess", json=FORM).json()
    assert form_only["statement_used"] is False
    assert "statement_daily_income" not in form_only["explainability"]["feature_importance"]


def test_demo_file_in_frontend_matches_the_generator() -> None:
    """The PDF the website offers must be the one these tests check."""
    demo = (
        Path(__file__).resolve().parents[2]
        / "pactolus-frontend"
        / "public"
        / "sample-statement.pdf"
    )
    if not demo.exists():
        pytest.skip("frontend folder not present")
    assert demo.read_bytes() == build_sample_statement_pdf()
