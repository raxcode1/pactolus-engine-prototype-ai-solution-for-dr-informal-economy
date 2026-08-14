"""Security helpers and authentication primitives."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone

import jwt
from jwt import InvalidTokenError

from src.core.config import settings


def create_access_token(subject: str, expires_delta: int | None = None) -> str:
    """Create a signed JWT access token for a given subject."""
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=expires_delta or settings.access_token_expire_minutes
    )
    to_encode: dict[str, str | float] = {"sub": subject, "exp": float(expire.timestamp())}
    return jwt.encode(to_encode, settings.jwt_secret, algorithm=settings.algorithm)


def decode_access_token(token: str) -> str:
    """Decode and validate a JWT token."""
    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=[settings.algorithm])
    except InvalidTokenError as exc:  # pragma: no cover - defensive guard
        raise ValueError("Invalid or expired token.") from exc
    if not payload.get("sub"):
        raise ValueError("Token missing subject.")
    return str(payload["sub"])
