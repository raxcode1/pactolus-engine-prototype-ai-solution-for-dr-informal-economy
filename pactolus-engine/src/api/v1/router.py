"""Top-level API routing for version 1 endpoints."""

from __future__ import annotations

from fastapi import APIRouter

from src.api.v1.credit import router as credit_router
from src.api.v1.fraud import router as fraud_router
from src.api.v1.jobs import router as jobs_router
from src.api.v1.loans import router as loans_router
from src.api.v1.spatial import router as spatial_router
from src.api.v1.statements import router as statements_router

router = APIRouter()
router.include_router(credit_router, prefix="/credit", tags=["credit"])
router.include_router(spatial_router, prefix="/spatial", tags=["spatial"])
router.include_router(loans_router, prefix="/loans", tags=["loans"])
router.include_router(fraud_router, prefix="/fraud", tags=["fraud"])
router.include_router(jobs_router, prefix="/jobs", tags=["jobs"])
router.include_router(statements_router, prefix="/statements", tags=["statements"])
