"""Job submission and queue monitoring endpoints."""

from __future__ import annotations

from fastapi import APIRouter

from src.schemas.credit import AlternativeCreditInput
from src.tasks.credit_tasks import process_credit_score

router = APIRouter()


@router.post("/credit-score")
def submit_credit_score_job(payload: AlternativeCreditInput) -> dict[str, str | object]:
    """Submit a credit assessment task to the asynchronous job queue."""
    result = process_credit_score.delay(payload.model_dump())
    return {
        "task_id": result.id,
        "status": "queued" if result.state in {"PENDING", "STARTED"} else "completed",
        "message": "Credit assessment queued for processing.",
    }
