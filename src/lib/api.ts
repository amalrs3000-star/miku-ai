import type { GenerationDraft, ToolId } from "../types.ts";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api/v1").replace(/\/$/, "");
type ApiGeneration = {
  id: string; type: string; prompt: string; status: string; options: Record<string, unknown>;
  result_url: string | null; error: string | null; created_at: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(API_BASE + path, { ...init, headers: { "Content-Type": "application/json", "X-Miku-Token": sessionStorage.getItem("miku.accessToken") || "", ...init?.headers } });
  } catch {
    throw new Error("Cannot reach the Miku AI backend. Check that FastAPI is running.");
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(typeof body?.detail === "string" ? body.detail : `Request failed (${response.status}). Check your settings.`);
  }
  return response.json() as Promise<T>;
}

function toDraft(row: ApiGeneration): GenerationDraft | null {
  const o = row.options || {};
  const tool = String(o.tool || (row.type === "image" ? "text-to-image" : "text-to-video"));
  if (tool !== "text-to-image" && tool !== "text-to-video") return null;
  const status = ["queued", "needs_provider", "processing", "completed", "failed"].includes(row.status)
    ? row.status as GenerationDraft["status"] : "failed";
  return {
    id: row.id, tool: tool as ToolId, prompt: row.prompt, negativePrompt: "",
    aspectRatio: (o.aspect_ratio as GenerationDraft["aspectRatio"]) || "16:9",
    durationSeconds: typeof o.duration === "number" ? o.duration : null,
    motion: null, seed: String(o.seed || ""), modelId: String(o.model || "provider_default"),
    templateId: (o.template_id as string) || null, createdAt: row.created_at,
    status, error: row.error, resultUrl: row.result_url,
  };
}

export async function createGeneration(input: Omit<GenerationDraft, "id" | "createdAt" | "status">): Promise<GenerationDraft> {
  const image = input.tool === "text-to-image";
  const payload = { prompt: input.prompt, aspect_ratio: input.aspectRatio, tool: input.tool,
    model: input.modelId, template_id: input.templateId,
    ...(image ? { seed: input.seed } : { duration: input.durationSeconds ?? 5 }) };
  const row = await request<ApiGeneration>(`/generations/${image ? "image" : "video"}`, {
    method: "POST", body: JSON.stringify(payload),
  });
  const draft = toDraft(row);
  if (!draft) throw new Error("Unsupported generation type.");
  return draft;
}

export async function listGenerations(): Promise<GenerationDraft[]> {
  return (await request<ApiGeneration[]>("/generations?limit=100")).map(toDraft)
    .filter((row): row is GenerationDraft => row !== null);
}

export async function getGeneration(id: string): Promise<GenerationDraft | null> {
  return toDraft(await request<ApiGeneration>(`/generations/${encodeURIComponent(id)}`));
}

export async function deleteGeneration(id: string): Promise<void> {
  await request(`/generations/${encodeURIComponent(id)}`, { method: "DELETE" });
}
