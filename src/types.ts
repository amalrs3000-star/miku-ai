export type ToolId = "text-to-video" | "text-to-image";
export type AspectRatio = "16:9" | "9:16" | "1:1" | "4:3" | "3:4" | "4:5" | "21:9";
export type ModelKind = "video" | "image";

export interface GenerationDraft {
  id: string;
  tool: ToolId;
  prompt: string;
  negativePrompt: string;
  aspectRatio: AspectRatio;
  durationSeconds: number | null;
  motion: number | null;
  seed: string;
  modelId: string;
  templateId: string | null;
  createdAt: string;
  status: "queued" | "needs_provider" | "processing" | "completed" | "failed";
  error?: string | null;
  resultUrl?: string | null;
}

export interface StudioConfig {
  id: ToolId;
  path: string;
  title: string;
  kicker: string;
  description: string;
  promptLabel: string;
  promptPlaceholder: string;
  requiresPrompt: boolean;
  showDuration: boolean;
  showMotion: boolean;
  showAspect: boolean;
  modelKind: ModelKind;
}

export interface CreativeTemplate {
  id: string;
  title: string;
  category: string;
  tool: ToolId;
  prompt: string;
  aspectRatio: AspectRatio;
  durationSeconds?: number;
  motion?: number;
  blurb: string;
  swatch: string;
}

export interface ModelOption {
  id: string;
  name: string;
  kind: ModelKind;
  summary: string;
}

export const toolLabels: Record<ToolId, string> = {
  "text-to-video": "Text to video",
  "text-to-image": "Text to image",
};

export const aspectOptions: AspectRatio[] = ["16:9", "9:16", "1:1", "4:3", "3:4"];
