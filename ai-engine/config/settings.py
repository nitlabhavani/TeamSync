"""Configuration for the TeamSync AI engine (env driven)."""
from __future__ import annotations

import os
from dataclasses import dataclass, field

try:  # optional
    from dotenv import load_dotenv

    load_dotenv()
except Exception:  # pragma: no cover
    pass


def _bool(name: str, default: bool) -> bool:
    return str(os.getenv(name, str(default))).lower() in {"1", "true", "yes"}


def _parse_origins(raw: str) -> list[str]:
    """Parse comma-separated CORS origins, stripping blanks and rejecting wildcards."""
    return [o.strip() for o in raw.split(",") if o.strip() and o.strip() != "*"]


@dataclass(frozen=True)
class Settings:
    host: str = os.getenv("AI_ENGINE_HOST", "127.0.0.1")
    port: int = int(os.getenv("AI_ENGINE_PORT", "8000"))
    debug: bool = _bool("AI_ENGINE_DEBUG", True)
    api_key: str = os.getenv("AI_ENGINE_KEY", "")
    upload_dir: str = os.getenv("AI_ENGINE_UPLOAD_DIR", os.path.join(os.path.dirname(__file__), "..", "uploads"))
    allowed_origins: list[str] = field(
        default_factory=lambda: _parse_origins(os.getenv("AI_ENGINE_ORIGINS", ""))
    )

    # Scoring weights
    weight_participation: float = 0.25
    weight_task_completion: float = 0.35
    weight_communication: float = 0.15
    weight_collaboration: float = 0.25

    # Deadline reminder schedule (days before due date)
    reminder_days: tuple = (5, 2, 1, 0)


settings = Settings()


def require_wsgi_api_key() -> None:
    """Require AI_ENGINE_KEY for production WSGI entry points unless explicitly bypassed."""
    if not settings.api_key and not _bool("AI_ENGINE_ALLOW_NO_KEY", False):
        raise RuntimeError(
            "AI_ENGINE_KEY must be set in production WSGI mode "
            "(set AI_ENGINE_ALLOW_NO_KEY=true to bypass)."
        )
