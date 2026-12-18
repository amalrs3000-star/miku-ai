import { formatWhen } from "../../lib/format.ts";
import type { AspectRatio, GenerationDraft } from "../../types.ts";

export function PreviewStage({ aspect, draft }: { aspect: AspectRatio; draft: GenerationDraft | null }) {
  return (
    <section className="flex min-h-[320px] min-w-0 flex-1 flex-col gap-3">
      <div className="preview-glow flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-3xl border border-white/10 p-4">
        {draft?.resultUrl ? (
          draft.tool === "text-to-video"
            ? <video src={draft.resultUrl} controls className="max-h-[60vh] w-full rounded-xl bg-black" />
            : <img src={draft.resultUrl} alt={draft.prompt} className="max-h-[60vh] max-w-full rounded-xl object-contain" />
        ) : (
          <div className="grid w-full max-w-2xl place-items-center rounded-2xl border border-dashed border-white/20 bg-black/20 p-5 text-center"
            style={{ aspectRatio: aspect.replace(":", " / ") }}>
            <div>
              <p className="text-xs uppercase tracking-widest text-glow">Output preview</p>
              <p className="mt-2 text-lg font-medium">{draft?.status === "processing" || draft?.status === "queued" ? "Generating…" : "Your creation appears here"}</p>
              {draft?.status === "needs_provider" ? <p className="mt-2 text-sm text-white/65">This earlier request was saved before the provider was connected. Enter a prompt and select Generate to try again.</p>
              : draft?.error ? <p role="alert" className="mt-2 text-sm text-rose-200">{draft.error}</p> : null}
            </div>
          </div>
        )}
      </div>
      {draft ? <div className="rounded-2xl border border-white/10 bg-panel/70 px-4 py-3 text-sm text-white/75">
        <span className="text-glow">{draft.status.replaceAll("_", " ")}</span> · {formatWhen(draft.createdAt)}
        <p className="mt-1 line-clamp-2">{draft.prompt}</p>
      </div> : null}
    </section>
  );
}
