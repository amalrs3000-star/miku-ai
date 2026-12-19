from fastapi import APIRouter, Depends, Header, HTTPException, Query, Request
from secrets import compare_digest
from collections import deque
from threading import Lock
from time import monotonic

from app.core.config import settings
from app.schemas import ImageGenerationRequest, VideoGenerationRequest, GenerationResponse, ProviderHealth
from app.services.generation_service import create_generation, get_generation, list_generations, delete_generation

router = APIRouter()

# Limit bursts against the shared provider account. Limits reset on restart.
_requests: dict[str, deque[float]] = {}
_all_requests: deque[float] = deque()
_rate_lock = Lock()


def limit_generation_requests(request: Request):
    now = monotonic()
    address = request.client.host if request.client else "unknown"
    with _rate_lock:
        for key in list(_requests):
            queue = _requests[key]
            while queue and queue[0] <= now - 60:
                queue.popleft()
            if not queue:
                del _requests[key]
        while _all_requests and _all_requests[0] <= now - 60:
            _all_requests.popleft()
        queue = _requests.get(address, deque())
        if len(queue) >= 6 or len(_all_requests) >= 30:
            raise HTTPException(status_code=429, detail="Too many generation requests. Please try again in a minute.",
                                headers={"Retry-After": "60"})
        queue.append(now)
        _requests[address] = queue
        _all_requests.append(now)


def generation_access(x_miku_token: str = Header(default="")):
    if not settings.public_generation and (
        not settings.access_token or not compare_digest(x_miku_token, settings.access_token)
    ):
        raise HTTPException(status_code=401, detail="Enter your studio access token in Settings.")


def require_studio_access(x_miku_token: str = Header(default="")):
    if settings.require_token and (
        not settings.access_token or not compare_digest(x_miku_token, settings.access_token)
    ):
        raise HTTPException(status_code=401, detail="Enter your studio access token in Settings.")


@router.get("/health")
def health():
    return {"status": "healthy", "service": "miku-ai-backend"}


@router.get("/providers", response_model=dict[str, ProviderHealth])
def provider_status():
    configured = bool(settings.wavespeed_api_key)
    provider = ProviderHealth(configured=configured, provider="wavespeed",
                              message="Key configured" if configured else "Set WAVESPEED_API_KEY on the server.")
    return {"image": provider, "video": provider}


@router.post("/generations/video", response_model=GenerationResponse, status_code=202, dependencies=[Depends(generation_access), Depends(limit_generation_requests)])
def request_video_generation(request: VideoGenerationRequest):
    return create_generation("video", request.prompt, request.model_dump(exclude={"prompt"}))


@router.post("/generations/image", response_model=GenerationResponse, status_code=202, dependencies=[Depends(generation_access), Depends(limit_generation_requests)])
def request_image_generation(request: ImageGenerationRequest):
    return create_generation("image", request.prompt, request.model_dump(exclude={"prompt"}))


@router.get("/generations", response_model=list[GenerationResponse], dependencies=[Depends(require_studio_access)])
def generations(limit: int = Query(default=20, ge=1, le=100)):
    return list_generations(limit)


@router.get("/generations/{generation_id}", response_model=GenerationResponse)
def generation_status(generation_id: str):
    item = get_generation(generation_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Generation not found")
    return item


@router.delete("/generations/{generation_id}", dependencies=[Depends(require_studio_access)])
def remove_generation(generation_id: str):
    if not delete_generation(generation_id):
        raise HTTPException(status_code=404, detail="Generation not found")
    return {"deleted": True}
