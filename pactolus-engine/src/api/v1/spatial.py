"""Spatial profiling API endpoints."""

from __future__ import annotations

from fastapi import APIRouter

from src.engines.spatial_profiler.profiler import SpatialProfiler

router = APIRouter()


@router.get("/profile")
def profile_zone(latitude: float, longitude: float) -> dict[str, float | bool]:
    """Return a simplified spatial economic profile for a coordinate."""
    profiler = SpatialProfiler()
    profile = profiler.profile_zone(latitude, longitude)
    return {
        "latitude": profile.latitude,
        "longitude": profile.longitude,
        "commercial_density": profile.commercial_density,
        "economic_stability": profile.economic_stability,
        "risk_zone": profile.risk_zone,
    }
