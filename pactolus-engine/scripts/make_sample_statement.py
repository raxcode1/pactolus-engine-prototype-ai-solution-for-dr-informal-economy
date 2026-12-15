"""Write the made-up demo statement used by the frontend.

Run from pactolus-engine:  python -m scripts.make_sample_statement
"""

from __future__ import annotations

from pathlib import Path

from src.engines.statement_reader.sample import build_sample_statement_pdf

TARGET = (
    Path(__file__).resolve().parents[2] / "pactolus-frontend" / "public" / "sample-statement.pdf"
)


def main() -> None:
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_bytes(build_sample_statement_pdf())
    print(f"Wrote {TARGET}")


if __name__ == "__main__":
    main()
