import { clip, formatWhen } from "../../lib/format.ts";
import { toolLabels, type GenerationDraft } from "../../types.ts";
import { Button } from "../ui/Button.tsx";

export function DraftCard({ draft, onRemove }: { draft: GenerationDraft; onRemove: (id: string) => void }) {
  return (
    <article className="flex flex-col rounded-3xl border border-white/10 bg-panel/85 p-4">
      <div className="mb-4 flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/25">
        {draft.resultUrl ? (draft.tool === "text-to-video"
          ? <video src={draft.resultUrl} controls preload="metadata" className="h-full w-full object-contain" />
          : <img src={draft.resultUrl} alt={draft.prompt} className="h-full w-full object-cover" />)
          : <span className="text-xs uppercase tracking-widest text-white/45">{draft.status.replaceAll("_", " ")}</span>}
      </div>
      <div className="flex flex-wrap gap-2 text-xs text-white/70">
        <span className="rounded-full bg-white/10 px-3 py-1">{toolLabels[draft.tool]}</span>
        <span className="rounded-full bg-violet/20 px-3 py-1 text-glow">{draft.status.replaceAll("_", " ")}</span>
      </div>
      <h3 className="mt-3 text-sm leading-6">{clip(draft.prompt, 160)}</h3>
      {draft.error ? <p className="mt-2 text-xs text-rose-200">{draft.error}</p> : null}
      <p className="mt-2 text-xs text-white/50">{formatWhen(draft.createdAt)} · {draft.aspectRatio}</p>
      <div className="mt-4 flex gap-2">
        {draft.resultUrl ? <a href={draft.resultUrl} target="_blank" rel="noreferrer"
          className="rounded-full bg-violet/25 px-4 py-2 text-sm text-white hover:bg-violet/40">Open media</a> : null}
        <Button variant="quiet" onClick={() => onRemove(draft.id)}>Remove</Button>
      </div>
    </article>
  );
}
