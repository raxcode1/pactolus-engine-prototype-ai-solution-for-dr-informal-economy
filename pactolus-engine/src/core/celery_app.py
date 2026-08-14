"""Celery application configuration for asynchronous processing jobs."""

from __future__ import annotations

from celery import Celery

from src.core.config import settings

celery_app = Celery(
    "pactolus_engine",
    broker=settings.redis_url,
    backend=settings.redis_url,
    include=["src.tasks.credit_tasks"],
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_always_eager=settings.app_env.lower() in {"development", "test"},
    task_eager_propagates=True,
    broker_connection_retry_on_startup=True,
)
