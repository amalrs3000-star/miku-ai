import { useState } from "react";
import { useStudio } from "../../context/StudioContext.tsx";
import { modelsFor } from "../../data/models.ts";
import { templateById } from "../../data/templates.ts";
import { aspectOptions, type AspectRatio, type StudioConfig } from "../../types.ts";
import { Inspector } from "./Inspector.tsx";
import { PreviewStage } from "./PreviewStage.tsx";
import { PromptDock } from "./PromptDock.tsx";

export function Studio({ config, initialTemplateId = "" }: { config: StudioConfig; initialTemplateId?: string }) {
  const { drafts, addDraft, notify } = useStudio();
  const template = templateById(initialTemplateId);
  const preset = template?.tool === config.id ? template : undefined;
  const models = modelsFor(config.modelKind);
  const validAspects = aspectOptions.filter(v => config.modelKind !== "video" || v !== "1:1");
  const [aspect, setAspect] = useState<AspectRatio>(preset && validAspects.includes(preset.aspectRatio) ? preset.aspectRatio : "16:9");
  const [duration, setDuration] = useState(preset?.durationSeconds && [5, 10, 15].includes(preset.durationSeconds) ? preset.durationSeconds : 5);
  const [seed, setSeed] = useState("");
  const [prompt, setPrompt] = useState(preset?.prompt ?? "");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const latest = drafts.find(draft => draft.tool === config.id) ?? null;

  async function generate() {
    if (submitting) return;
    if (prompt.trim().length < 3) { setError("Write a prompt of at least 3 characters."); return; }
    setSubmitting(true);
    setError("");
    try {
      await addDraft({ tool: config.id, prompt: prompt.trim(), aspectRatio: aspect,
        durationSeconds: config.showDuration ? duration : null, seed, modelId: models[0].id,
        negativePrompt: "", motion: null, templateId: preset?.id ?? null });
      notify("Generation request submitted. Check the preview for its status.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit generation.");
    } finally { setSubmitting(false); }
  }

  return (
    <div className="mx-auto flex min-h-full max-w-[1600px] flex-col gap-5 p-4 md:p-6">
      <header>
        <p className="text-xs uppercase tracking-[0.16em] text-glow">{config.kicker} studio</p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight">{config.title}</h2>
        <p className="mt-2 text-sm text-white/65">{config.description}</p>
      </header>
      <div className="flex flex-1 flex-col gap-5 lg:flex-row">
        <PreviewStage aspect={aspect} draft={latest} />
        <Inspector config={config} models={models} modelId={models[0].id} aspect={aspect} duration={duration}
          seed={seed} onAspect={setAspect} onDuration={setDuration} onSeed={setSeed} />
      </div>
      {error ? <p role="alert" className="text-sm text-rose-200">{error}</p> : null}
      <PromptDock label={config.promptLabel} placeholder={config.promptPlaceholder} prompt={prompt}
        onPrompt={setPrompt} onSubmit={generate} submitting={submitting} />
    </div>
  );
}
