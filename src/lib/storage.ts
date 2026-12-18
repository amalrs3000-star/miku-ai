import type { GenerationDraft, ToolId } from "../types.ts";

const DRAFT_KEY = "miku.drafts.v1";
const NAME_KEY = "miku.displayName";

const tools = new Set<ToolId>(["text-to-video", "text-to-image"]);

function isDraft(value: unknown): value is GenerationDraft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Partial<GenerationDraft>;
  return (
    typeof draft.id === "string" &&
    typeof draft.tool === "string" &&
    tools.has(draft.tool) &&
    typeof draft.prompt === "string" &&
    typeof draft.createdAt === "string" &&
    ["queued", "needs_provider", "processing", "completed", "failed"].includes(draft.status ?? "")
  );
}

export function readDrafts(): GenerationDraft[] {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isDraft);
  } catch {
    return [];
  }
}

export function writeDrafts(drafts: GenerationDraft[]): void {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts));
}

export function readDisplayName(): string {
  const stored = localStorage.getItem(NAME_KEY);
  return stored?.trim() ? stored : "Guest";
}

export function writeDisplayName(name: string): void {
  localStorage.setItem(NAME_KEY, name.trim() || "Guest");
}
