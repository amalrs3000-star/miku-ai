import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app
from app.services.wavespeed_client import ProviderError, IMAGE_MODEL, VIDEO_MODEL


class GenerationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.config = patch.multiple(settings, database_path=str(Path(self.temp.name) / "test.db"),
                                     wavespeed_api_key="test-key")
        self.config.start()
        self.addCleanup(self.config.stop)
        self.client = TestClient(app)
        self.client.__enter__()
        self.addCleanup(self.client.__exit__, None, None, None)

    @patch("app.services.generation_service.WaveSpeedClient")
    def test_image_and_video_lifecycle(self, provider):
        provider.return_value.submit.return_value = {"id": "pred_123", "status": "created"}
        provider.return_value.result.return_value = {
            "status": "completed", "outputs": ["https://example.com/output"]
        }
        for kind, model, extra in (("image", IMAGE_MODEL, {"aspect_ratio": "1:1"}),
                                   ("video", VIDEO_MODEL, {"duration": 5, "aspect_ratio": "16:9"})):
            response = self.client.post(f"/api/v1/generations/{kind}", json={"prompt": "A quiet garden", **extra})
            self.assertEqual(response.status_code, 202)
            job = response.json()
            self.assertEqual(job["status"], "processing")
            self.assertEqual(provider.return_value.submit.call_args.args[0], model)
            result = self.client.get(f"/api/v1/generations/{job['id']}").json()
            self.assertEqual(result["status"], "completed")
            self.assertEqual(result["result_url"], "https://example.com/output")
        self.assertEqual(len(self.client.get("/api/v1/generations").json()), 2)

    def test_invalid_and_missing_key(self):
        self.assertEqual(self.client.post("/api/v1/generations/video",
                                          json={"prompt": "A garden", "duration": 7}).status_code, 422)
        settings.wavespeed_api_key = ""
        result = self.client.post("/api/v1/generations/image", json={"prompt": "A garden"}).json()
        self.assertEqual(result["status"], "needs_provider")

    @patch("app.services.generation_service.WaveSpeedClient")
    def test_provider_errors(self, provider):
        provider.return_value.submit.side_effect = ProviderError("Submission uncertain.")
        result = self.client.post("/api/v1/generations/image", json={"prompt": "A garden"}).json()
        self.assertEqual(result["status"], "failed")
        self.assertEqual(provider.return_value.submit.call_count, 1)

    @patch("app.services.generation_service.WaveSpeedClient")
    def test_transient_poll_and_failure(self, provider):
        provider.return_value.submit.return_value = {"id": "pred_123", "status": "created"}
        job = self.client.post("/api/v1/generations/video", json={"prompt": "A garden"}).json()
        provider.return_value.result.side_effect = ProviderError("Temporary error", transient=True)
        self.assertEqual(self.client.get(f"/api/v1/generations/{job['id']}").json()["status"], "processing")
        provider.return_value.result.side_effect = None
        provider.return_value.result.return_value = {"status": "failed"}
        self.assertEqual(self.client.get(f"/api/v1/generations/{job['id']}").json()["status"], "failed")
