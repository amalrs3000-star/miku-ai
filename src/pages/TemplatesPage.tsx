import { useState } from "react";
import { Link } from "react-router-dom";
import { templates } from "../data/templates.ts";
import { toolLabels } from "../types.ts";

export function TemplatesPage() {
  const [filter, setFilter] = useState<"all" | "text-to-image" | "text-to-video">("all");
  const visible = templates.filter(item => filter === "all" || item.tool === filter);
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
      <h2 className="text-3xl font-semibold tracking-tight">Templates</h2>
      <p className="mt-2 text-sm text-white/65">Explore visual references and start with a ready to use prompt.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {([["all", "All"], ["text-to-image", "Images"], ["text-to-video", "Videos"]] as const).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setFilter(id)} aria-pressed={filter === id}
            className={`rounded-full px-4 py-2 text-sm ${filter === id ? "bg-violet text-ink" : "bg-white/10 text-white/75"}`}>{label}</button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map(template => (
          <article key={template.id} className="overflow-hidden rounded-3xl border border-white/10 bg-panel/80">
            <img src={template.preview} alt={template.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            <div className="p-5">
              <div className="flex justify-between gap-2 text-xs text-glow">
                <span>{template.category}</span><span>{toolLabels[template.tool]}</span>
              </div>
              <h3 className="mt-2 text-xl font-medium">{template.title}</h3>
              <p className="mt-1 text-sm text-white/65">{template.blurb}</p>
              <p className="mt-3 line-clamp-3 text-sm text-white/55">{template.prompt}</p>
              <Link to={`/app/${template.tool}?template=${template.id}`}
                className="mt-4 inline-flex rounded-full bg-violet px-4 py-2 text-sm font-medium text-ink">Use template</Link>
              <a href={template.source} target="_blank" rel="noreferrer"
                className="mt-3 block text-xs text-white/50 underline hover:text-white">{template.credit}</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
