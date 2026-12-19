import os
from dataclasses import dataclass, field
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[2] / ".env")


@dataclass
class Settings:
    app_name: str = os.getenv("APP_NAME", "Miku AI Backend")
    database_path: str = os.getenv("DATABASE_PATH", "miku_ai.db")
    cors_origins: str = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
    require_token: bool = os.getenv("MIKU_REQUIRE_TOKEN", "false").lower() == "true"
    public_generation: bool = os.getenv("MIKU_PUBLIC_GENERATION", "true").lower() == "true"
    access_token: str = field(default_factory=lambda: os.getenv("MIKU_ACCESS_TOKEN", "").strip(), repr=False)
    wavespeed_api_key: str = field(default_factory=lambda: os.getenv("WAVESPEED_API_KEY", "").strip(), repr=False)


settings = Settings()
