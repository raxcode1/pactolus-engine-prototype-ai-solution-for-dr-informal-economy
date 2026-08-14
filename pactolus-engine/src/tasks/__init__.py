"""Task module definitions for asynchronous platform jobs."""

from src.tasks.credit_tasks import process_credit_score

__all__ = ["process_credit_score"]
