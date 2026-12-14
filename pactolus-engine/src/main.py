"""Application entry point for the Pactolus Engine AI service."""

from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.api.v1.router import router as api_v1_router
from src.core.config import settings

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Enterprise credit and risk intelligence platform for informal economy finance.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_v1_router, prefix=settings.api_v1_prefix)


@app.get("/health")
def health() -> dict[str, str]:
    """Simple backend health check endpoint."""
    return {"status": "ok", "service": settings.app_name}
