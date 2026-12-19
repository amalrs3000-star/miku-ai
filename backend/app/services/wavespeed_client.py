import re
import time
from urllib.parse import urlparse

import httpx

from app.core.config import settings

BASE_URL = "https://api.wavespeed.ai/api/v3"
IMAGE_MODEL = "wavespeed-ai/flux-dev"
VIDEO_MODEL = "wavespeed-ai/cinematic-video-generator"
TRANSIENT = {429, 500, 502, 503, 504}


class ProviderError(Exception):
    def __init__(self, message: str, transient: bool = False):
        super().__init__(message)
        self.transient = transient


def provider_error_message(status_code: int, body: object) -> str:
    """Translate provider errors without exposing raw responses or credentials."""
    data = body if isinstance(body, dict) else {}
    code = str(data.get("code", ""))
    message = " ".join(str(data.get(key, "")) for key in ("message", "error")).lower()
    if code == "1407" or ("credit" in message and any(word in message for word in ("insufficient", "not enough", "balance"))):
        return "WaveSpeed reports insufficient credits. Check your WaveSpeed balance."
    if code == "1200":
        return "WaveSpeed rejected the prompt under its content policy. Try a different prompt."
    if code in {"1400", "1401"}:
        return f"WaveSpeed rejected a generation parameter (code {code}). Check the prompt and settings."
    if code == "4005":
        return "WaveSpeed could not calculate the model price (code 4005). Check the model or contact WaveSpeed support."
    if status_code in {401, 403}:
        return "WaveSpeed denied access. Check the API key and its model permissions."
    if status_code == 429:
        return "WaveSpeed rate limit reached. Wait before trying again."
    suffix = f" (provider code {code})" if re.fullmatch(r"[1-9][0-9]{3}", code) else ""
    if 200 <= status_code < 300:
        return f"WaveSpeed generation failed{suffix}. Check WaveSpeed history for details."
    return f"WaveSpeed returned HTTP {status_code}{suffix}. Check WaveSpeed account history before retrying."


class WaveSpeedClient:
    def __init__(self):
        self.headers = {"Authorization": f"Bearer {settings.wavespeed_api_key}"}

    def _request(self, method: str, path: str, payload=None) -> dict:
        try:
            with httpx.Client(timeout=30, follow_redirects=False) as client:
                response = client.request(method, BASE_URL + "/" + path, headers=self.headers, json=payload)
        except httpx.RequestError:
            message = ("Submission outcome is uncertain. Check WaveSpeed history before retrying."
                       if method == "POST" else "WaveSpeed is temporarily unreachable.")
            raise ProviderError(message, transient=method == "GET") from None
        if not response.is_success:
            try:
                error_body = response.json()
            except ValueError:
                error_body = {}
            raise ProviderError(provider_error_message(response.status_code, error_body),
                                transient=response.status_code in TRANSIENT)
        try:
            body = response.json()
            if body.get("code", 200) not in (0, 200):
                raise ProviderError(provider_error_message(response.status_code, body))
            data = body.get("data", body)
            if not isinstance(data, dict):
                raise ValueError()
            return data
        except (ValueError, KeyError, AttributeError):
            message = ("Invalid submission response. Check WaveSpeed history before retrying."
                       if method == "POST" else "Invalid WaveSpeed result response.")
            raise ProviderError(message) from None

    def submit(self, model: str, payload: dict) -> dict:
        if model not in (IMAGE_MODEL, VIDEO_MODEL):
            raise ValueError("Unsupported model")
        data = self._request("POST", model, payload)
        if not isinstance(data.get("id"), str) or not re.fullmatch(r"[A-Za-z0-9_-]+", data["id"]):
            raise ProviderError("Missing prediction ID. Check WaveSpeed history before retrying.")
        return data

    def result(self, prediction_id: str) -> dict:
        if not re.fullmatch(r"[A-Za-z0-9_-]+", prediction_id):
            raise ProviderError("Invalid prediction ID.")
        for attempt in range(3):
            try:
                return self._request("GET", f"predictions/{prediction_id}/result")
            except ProviderError as exc:
                if not exc.transient or attempt == 2:
                    raise
                time.sleep(2 ** (attempt + 1))


def media_urls(outputs) -> list[str]:
    if not isinstance(outputs, list):
        return []
    return [value for value in outputs if isinstance(value, str)
            and urlparse(value).scheme == "https" and urlparse(value).netloc]
