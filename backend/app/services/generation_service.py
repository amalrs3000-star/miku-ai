import json
import uuid
from datetime import datetime, timezone

from app.core.config import settings
from app.db import get_db
from app.services.wavespeed_client import (
    IMAGE_MODEL, VIDEO_MODEL, ProviderError, WaveSpeedClient, media_urls, provider_error_message,
)

SIZES = {"1:1": (1024, 1024), "16:9": (1024, 576), "9:16": (576, 1024),
         "4:3": (1024, 768), "3:4": (768, 1024)}


def decode(row):
    outputs = json.loads(row["outputs_json"]) if row["outputs_json"] else []
    if not outputs and row["result_url"]:
        outputs = [row["result_url"]]
    return {"id": row["id"], "type": row["type"], "prompt": row["prompt"],
            "status": row["status"], "options": json.loads(row["options_json"]),
            "result_url": row["result_url"], "outputs": outputs,
            "error": row["error"], "created_at": row["created_at"]}


def update(generation_id, **fields):
    allowed = {"status", "error", "prediction_id", "result_url", "outputs_json"}
    if not fields or not fields.keys() <= allowed:
        raise ValueError("Invalid update")
    with get_db() as conn:
        conn.execute("UPDATE generations SET " + ", ".join(f"{key} = ?" for key in fields)
                     + " WHERE id = ?", (*fields.values(), generation_id))
        conn.commit()


def apply_result(generation_id, data):
    status = data.get("status")
    if status == "completed":
        outputs = media_urls(data.get("outputs"))
        if not outputs:
            update(generation_id, status="failed", error="WaveSpeed returned no usable media URLs.")
        else:
            update(generation_id, status="completed", result_url=outputs[0],
                   outputs_json=json.dumps(outputs), error=None)
    elif status in {"failed", "cancelled", "timeout", "deleted"}:
        update(generation_id, status="failed", error=provider_error_message(200, data))
    else:
        update(generation_id, status="processing", error=None)


def create_generation(kind: str, prompt: str, options: dict) -> dict:
    generation_id = str(uuid.uuid4())
    model = IMAGE_MODEL if kind == "image" else VIDEO_MODEL
    options = {**options, "model": model}
    created_at = datetime.now(timezone.utc).isoformat()
    configured = bool(settings.wavespeed_api_key)
    with get_db() as conn:
        conn.execute("""INSERT INTO generations
            (id, type, prompt, status, options_json, error, created_at, provider_model)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            (generation_id, kind, prompt, "queued" if configured else "needs_provider",
             json.dumps(options), None if configured else "WaveSpeed API key is not configured.",
             created_at, model))
        conn.commit()
    if configured:
        if kind == "image":
            width, height = SIZES[options["aspect_ratio"]]
            payload = {"prompt": prompt, "size": f"{width}*{height}"}
            if options.get("seed"):
                payload["seed"] = int(options["seed"])
        else:
            payload = {"prompt": prompt, "aspect_ratio": options["aspect_ratio"],
                       "duration": options["duration"]}
        try:
            data = WaveSpeedClient().submit(model, payload)
            update(generation_id, prediction_id=data["id"], status="processing")
            apply_result(generation_id, data)
        except ProviderError as exc:
            update(generation_id, status="failed", error=str(exc))
    return get_generation(generation_id, refresh=False)


def get_generation(generation_id: str, refresh=True):
    with get_db() as conn:
        row = conn.execute("SELECT * FROM generations WHERE id = ?", (generation_id,)).fetchone()
    if row is None:
        return None
    if refresh and row["status"] in {"queued", "processing"} and row["prediction_id"] and settings.wavespeed_api_key:
        try:
            apply_result(generation_id, WaveSpeedClient().result(row["prediction_id"]))
        except ProviderError as exc:
            if not exc.transient:
                update(generation_id, status="failed", error=str(exc))
        return get_generation(generation_id, refresh=False)
    return decode(row)


def list_generations(limit=20):
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM generations ORDER BY created_at DESC LIMIT ?", (limit,)).fetchall()
    return [decode(row) for row in rows]


def delete_generation(generation_id):
    with get_db() as conn:
        cursor = conn.execute("DELETE FROM generations WHERE id = ?", (generation_id,))
        conn.commit()
        return cursor.rowcount > 0
