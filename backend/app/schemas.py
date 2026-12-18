from typing import Literal

from pydantic import BaseModel, Field

ImageRatio = Literal["1:1", "16:9", "9:16", "4:3", "3:4"]
VideoRatio = Literal["16:9", "9:16", "4:3", "3:4"]


class ImageGenerationRequest(BaseModel):
    prompt: str = Field(min_length=3, max_length=2000)
    aspect_ratio: ImageRatio = "1:1"
    seed: str = Field(default="", pattern=r"^([0-9]{1,10})?$")
    tool: Literal["text-to-image"] = "text-to-image"
    template_id: str | None = None
    model: str = "provider_default"


class VideoGenerationRequest(BaseModel):
    prompt: str = Field(min_length=3, max_length=2000)
    duration: Literal[5, 10, 15] = 5
    aspect_ratio: VideoRatio = "16:9"
    tool: Literal["text-to-video"] = "text-to-video"
    template_id: str | None = None
    model: str = "provider_default"


class GenerationResponse(BaseModel):
    id: str
    type: str
    prompt: str
    status: str
    options: dict
    result_url: str | None = None
    outputs: list[str] = Field(default_factory=list)
    error: str | None = None
    created_at: str


class ProviderHealth(BaseModel):
    configured: bool
    provider: str
    message: str
