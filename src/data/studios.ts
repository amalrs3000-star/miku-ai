import type { StudioConfig, ToolId } from "../types.ts";

export const studios: StudioConfig[] = [
  {
    id: "text-to-video", path: "/app/text-to-video", title: "Text to video", kicker: "Motion",
    description: "Turn a written scene into a cinematic video.",
    promptLabel: "Scene prompt",
    promptPlaceholder: "A glass pavilion at dusk, slow lateral camera move, rain on the lens...",
    requiresPrompt: true, showDuration: true, showMotion: false, showAspect: true, modelKind: "video",
  },
  {
    id: "text-to-image", path: "/app/text-to-image", title: "Text to image", kicker: "Still",
    description: "Create a finished image from your imagination.",
    promptLabel: "Image prompt",
    promptPlaceholder: "Editorial photograph of a ceramic cup on wet stone, soft north light...",
    requiresPrompt: true, showDuration: false, showMotion: false, showAspect: true, modelKind: "image",
  },
];

export function studioById(id: ToolId): StudioConfig {
  const studio = studios.find((item) => item.id === id);
  if (!studio) throw new Error(`Unknown studio ${id}`);
  return studio;
}
