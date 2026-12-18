import { useState } from "react";
import { Link } from "react-router-dom";
import { DraftCard } from "../components/library/DraftCard.tsx";
import { useStudio } from "../context/StudioContext.tsx";
import { toolLabels, type ToolId } from "../types.ts";

const filters: Array<{ id: "all" | ToolId; label: string }> = [
  { id: "all", label: "All" },
  { id: "text-to-video", label: toolLabels["text-to-video"] },
  { id: "text-to-image", label: toolLabels["text-to-image"] },
];

export function LibraryPage() {
  const { drafts, removeDraft } = useStudio();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = filter === "all" ? drafts : drafts.filter((draft) => draft.tool === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Library</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">
            Browse your generation history and open completed media.
          </p>
        </div>
        <Link to="/app/text-to-video" className="text-sm text-glow">
          New text to video
        </Link>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-3 py-1.5 text-sm ${
              filter === item.id ? "bg-white text-ink" : "bg-white/5 text-white/70 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center">
          <p className="text-lg text-white/85">Nothing in this view.</p>
          <p className="mt-2 text-sm text-white/45">Submit a request from any studio and it will appear here.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((draft) => (
            <DraftCard key={draft.id} draft={draft} onRemove={removeDraft} />
          ))}
        </div>
      )}
    </div>
  );
}
