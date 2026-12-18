import type { ModelOption } from "../types.ts";

export const models: ModelOption[] = [
  { id: "wavespeed-ai/flux-dev", name: "FLUX Dev", kind: "image",
    summary: "Detailed image generation from text." },
  { id: "wavespeed-ai/cinematic-video-generator", name: "Cinematic Video", kind: "video",
    summary: "Cinematic video generation from text." },
];

export function modelsFor(kind: ModelOption["kind"]): ModelOption[] {
  return models.filter((model) => model.kind === kind);
}
