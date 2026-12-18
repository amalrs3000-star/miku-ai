import { Link, useLocation } from "react-router-dom";
import { DraftCard } from "../components/library/DraftCard.tsx";
import { useStudio } from "../context/StudioContext.tsx";
import { studios } from "../data/studios.ts";
import { templates } from "../data/templates.ts";

export function DashboardPage() {
  const { drafts, removeDraft } = useStudio();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;
  const recent = drafts.slice(0, 3);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 md:px-6">
      {notice ? (
        <p className="rounded-2xl border border-violet/30 bg-violet/10 px-4 py-3 text-sm leading-6 text-white/80">{notice}</p>
      ) : null}
      <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_10%_0%,rgba(141,107,255,0.35),transparent_36%),radial-gradient(circle_at_90%_20%,rgba(58,215,255,0.16),transparent_32%),linear-gradient(#14141d,#0d0d14)] p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.18em] text-white/50">Overview</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">What do you want to make?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
          Pick a tool, set the frame, and generate from your prompt.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {studios.map((studio) => (
          <Link
            key={studio.id}
            to={studio.path}
            className="rounded-3xl border border-white/10 bg-panel/70 p-5 transition hover:border-white/20"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-white/40">{studio.kicker}</p>
            <h3 className="mt-2 text-xl font-medium">{studio.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/55">{studio.description}</p>
          </Link>
        ))}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-medium">Recent drafts</h3>
          <Link to="/app/library" className="text-sm text-white/60 hover:text-white">
            Library
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 px-5 py-10 text-center">
            <p className="text-white/80">Your library is empty.</p>
            <p className="mt-2 text-sm text-white/45">Saved requests will show up here as text, without fake thumbnails.</p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-3">
            {recent.map((draft) => (
              <DraftCard key={draft.id} draft={draft} onRemove={removeDraft} />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-medium">Start from a preset</h3>
          <Link to="/app/templates" className="text-sm text-white/60 hover:text-white">
            Templates
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {templates.slice(0, 4).map((template) => (
            <Link
              key={template.id}
              to={`/app/${template.tool}?template=${template.id}`}
              className="rounded-2xl border border-white/10 bg-white/4 p-4 hover:bg-white/7"
            >
              <p className="text-xs text-white/40">{template.category}</p>
              <p className="mt-1 font-medium">{template.title}</p>
              <p className="mt-2 text-sm leading-5 text-white/50">{template.blurb}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
