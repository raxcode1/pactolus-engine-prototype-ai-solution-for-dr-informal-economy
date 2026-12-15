"""Schemas describing informal-credit data inputs."""

from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field, field_validator

from src.schemas.statements import StatementScoreInput


class AlternativeCreditInput(BaseModel):
    """Representative alternative-data profile for an informal borrower."""

    applicant_id: str = Field(..., min_length=1, description="Unique applicant identifier.")
    daily_cash_sales: float = Field(..., ge=0.0, description="Average daily cash sales.")
    supplier_invoice_frequency: float = Field(..., ge=0.0, description="Supplier invoice count or frequency index.")
    telco_topup_amount: float = Field(..., ge=0.0, description="Monthly telco recharges.")
    utility_payment_history: float = Field(..., ge=0.0, description="Utility payment consistency score or amount index.")
    foot_traffic_index: float = Field(..., ge=0.0, le=100.0, description="Local foot-traffic intensity score.")
    geo_latitude: float = Field(..., ge=-90.0, le=90.0, description="Latitude coordinate.")
    geo_longitude: float = Field(..., ge=-180.0, le=180.0, description="Longitude coordinate.")
    business_sector: str = Field(..., min_length=1, description="Primary business activity.")
    income_cycle: Literal["daily", "weekly", "monthly"] = Field(
        default="daily",
        description="Primary income cycle for repayment scheduling.",
    )
    statement: StatementScoreInput | None = Field(
        default=None,
        description="Signals from POST /api/v1/statements/analyze. Leave out to score the form alone.",
    )

    @field_validator("business_sector")
    @classmethod
    def normalize_business_sector(cls, value: str) -> str:
        """Normalize the business sector to a trimmed string."""
        return value.strip()

    @property
    def coordinates(self) -> tuple[float, float]:
        """Return the geospatial coordinates as a tuple."""
        return (self.geo_latitude, self.geo_longitude)
