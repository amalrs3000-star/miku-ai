import sqlite3
from contextlib import contextmanager

from app.core.config import settings


@contextmanager
def get_db():
    conn = sqlite3.connect(settings.database_path, timeout=10)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()


def init_db():
    with get_db() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS generations (
                id TEXT PRIMARY KEY, type TEXT NOT NULL, prompt TEXT NOT NULL,
                status TEXT NOT NULL, options_json TEXT NOT NULL, result_url TEXT,
                error TEXT, created_at TEXT NOT NULL
            )
        """)
        columns = {row["name"] for row in conn.execute("PRAGMA table_info(generations)")}
        for name in ("prediction_id", "provider_model", "outputs_json"):
            if name not in columns:
                conn.execute(f"ALTER TABLE generations ADD COLUMN {name} TEXT")
        conn.commit()
