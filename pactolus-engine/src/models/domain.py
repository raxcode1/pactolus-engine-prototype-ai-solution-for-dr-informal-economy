"""Domain models and shared base classes for Pactolus Engine AI."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass
class BaseModel:
    """Base dataclass used across domain-level service contracts."""

    created_at: str | None = None
    updated_at: str | None = None
    metadata: dict[str, Any] = field(default_factory=dict)
