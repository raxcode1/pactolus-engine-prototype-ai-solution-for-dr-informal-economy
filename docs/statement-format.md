# Bank statement reader

`POST /api/v1/statements/analyze` reads a PDF bank statement in memory and returns the
income signals found in it. Accepted files stay in memory and are not saved anywhere.

## Supported statements

- Text-based PDFs (the text can be selected in a PDF viewer). Scanned statements are not supported yet.
- Up to 1 MB and 20 pages, not password-protected.
- At least 28 days of activity for the statement to count in the score.

The reader understands one layout, shown below. Real banks each use their own layout, so
supporting one means adding its line pattern to `pactolus-engine/src/engines/statement_reader/parser.py`.

```
Account holder: Colmado La Esquina (sample)
Account number: ****4821
Currency: DOP
Statement period: 2026-09-01 to 2026-11-30
Opening balance: 18,450.00

Date        Description                       Amount       Balance
2026-09-01  Cash deposit - daily sales      2,512.40     20,962.40
2026-09-07  Supplier payment - groceries   -8,120.00     12,842.40
Closing balance: 12,842.40
```

- Dates: `2026-09-01` or day first, `01/09/2026`.
- Amounts are signed: negative for money out. `RD$` in front is accepted.
- Header lines are optional. Without a period line, the first and last transaction dates are used.

A made-up example lives at `pactolus-frontend/public/sample-statement.pdf`. Rebuild it with
`python -m scripts.make_sample_statement` from `pactolus-engine`.

## What it measures

| Signal | How it is worked out |
|---|---|
| Average daily income | Income deposits ÷ days in the period |
| Income steadiness (0-100) | 100 × (1 − coefficient of variation) of income per full 7-day block, floored at 0 |
| Days with income | Share of days with at least one income deposit |
| Net daily cash flow | (All deposits − all withdrawals) ÷ days |
| Lowest balance, days below zero | From the running balance |
| Balance check | Each line's balance must equal the previous balance plus the amount |

Deposits whose description mentions a loan, a refund, a reversal or a transfer between own
accounts are shown but not counted as income.

A statement is marked usable for scoring only when the balances add up, it covers at least
28 days and it has income deposits. Lines that don't add up suggest a missing page or an edited file.

## How it changes the score

`POST /api/v1/credit/assess` takes an optional `statement` object with `average_daily_income`
and `income_stability`. When it is present, a second weight table is used, so form-only scores
do not change:

| Signal | Form only | With statement |
|---|---|---|
| Daily cash sales (declared) | 30% | 20% |
| Utility payment record | 25% | 20% |
| Supplier invoice frequency | 20% | 15% |
| Foot-traffic index | 15% | 12% |
| Phone top-ups | 10% | 8% |
| Statement income per day | | 15% |
| Statement income steadiness | | 10% |

A weak statement can lower a score compared with the form alone. That is intended: verified
income replaces part of the weight of self-reported income.

## Limits

- In the demo the browser sends the two statement signals with the assessment, so a visitor
  could edit them. A production system would keep the analysis on the server and refer to it by ID.
- Keyword rules decide what counts as income; they will miss some cases.
- The public demo asks visitors not to upload real statements.
