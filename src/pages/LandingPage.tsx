import { Link } from "react-router-dom";
import { Logo } from "../components/brand/Logo.tsx";
import { ButtonLink } from "../components/ui/Button.tsx";
import { studios } from "../data/studios.ts";
import { templates } from "../data/templates.ts";

const stages = [
  { id: "01", title: "Studio interface", detail: "Dashboard, tools, templates, and library.", current: true },
  { id: "02", title: "API", detail: "FastAPI service and request contracts." },
  { id: "03", title: "Accounts", detail: "Authentication and a database." },
  { id: "04", title: "Models", detail: "Server-side video and image inference." },
  { id: "05", title: "Library files", detail: "Storage, history, and downloads." },
];

export function LandingPage() {
  return (
    <div className="mesh min-h-dvh bg-ink text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <Logo />
        <nav className="flex items-center gap-2 text-sm">
          <a href="#tools" className="hidden rounded-full px-3 py-2 text-white/70 hover:text-white sm:inline">
            Tools
          </a>
          <a href="#roadmap" className="hidden rounded-full px-3 py-2 text-white/70 hover:text-white sm:inline">
            Roadmap
          </a>
          <Link to="/login" className="rounded-full px-3 py-2 text-white/80 hover:text-white">
            Sign in
          </Link>
          <ButtonLink to="/app" className="px-4 py-2">
            Open studio
          </ButtonLink>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
          <div className="orb pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-violet/20 blur-3xl" />
          <div className="relative rise">
            <p className="text-xs uppercase tracking-[0.2em] text-glow">Creative studio</p>
            <h1 className="mt-4 max-w-xl text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl">
              Direct the frame.
              <span className="block bg-[linear-gradient(120deg,#efeaff,#9ec4ff_40%,#71ead6)] bg-clip-text text-transparent">
                Miku holds the shot.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
              A dark studio for text-to-video, text-to-image, and templates. Create images and cinematic videos from your prompts in one studio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/app">Enter the studio</ButtonLink>
              <ButtonLink to="/signup" variant="ghost">
                Create an account later
              </ButtonLink>
            </div>
          </div>

          <div className="rise relative rounded-[28px] border border-white/10 bg-charcoal/80 p-4 shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
            <div className="rounded-2xl border border-white/8 bg-ink p-4">
              <div className="mb-4 flex items-center justify-between text-xs text-white/45">
                <span>Text to video</span>
                <span className="rounded-full border border-amber-200/30 px-2 py-1 text-amber-100">Creative studio</span>
              </div>
              <div className="hero-art relative flex aspect-video items-end overflow-hidden rounded-2xl border border-white/15 p-4">
                <div className="hero-sphere" aria-hidden="true" />
                <div className="relative z-10 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-xs text-white/85 backdrop-blur">
                  Miku creative studio
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3">
                <p className="font-mono text-xs leading-5 text-white/70">
                  Glass pavilion at dusk, slow lateral move, rain on the lens…
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-white/40">16:9 · 5 seconds</span>
                  <span className="rounded-full bg-[linear-gradient(120deg,#b287ff,#71ead6)] px-3 py-1 text-xs">Generate</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="tools" className="mx-auto max-w-6xl px-5 pb-20">
          <h2 className="text-2xl font-semibold tracking-tight">Two tools, one desk</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">
            Each tool keeps its own controls. Find your generated media in the library.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {studios.map((studio) => (
              <Link
                key={studio.id}
                to={studio.path}
                className="group rounded-3xl border border-white/10 bg-white/4 p-5 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/7"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-white/40">{studio.kicker}</p>
                <h3 className="mt-2 text-xl font-medium tracking-tight">{studio.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{studio.description}</p>
                <span className="mt-4 inline-block text-sm text-glow">Open</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Prompt presets</h2>
              <p className="mt-2 text-sm text-white/55">Templates fill the composer. They are not finished pieces.</p>
            </div>
            <Link to="/app/templates" className="text-sm text-white/70 hover:text-white">
              All templates
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {templates.slice(0, 4).map((template) => (
              <Link
                key={template.id}
                to={`${studios.find((studio) => studio.id === template.tool)?.path}?template=${template.id}`}
                className="overflow-hidden rounded-3xl border border-white/10"
              >
                <img src={template.preview} alt="" loading="lazy" className="h-28 w-full object-cover" />
                <div className="bg-charcoal p-4">
                  <p className="text-xs text-white/40">{template.category}</p>
                  <h3 className="mt-1 font-medium">{template.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="roadmap" className="mx-auto max-w-6xl px-5 pb-24">
          <h2 className="text-2xl font-semibold tracking-tight">Built in stages</h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-3">
            {stages.map((stage) => (
              <li
                key={stage.id}
                className={`rounded-3xl border p-5 ${
                  stage.current ? "border-violet/40 bg-violet/10" : "border-white/10 bg-white/3"
                }`}
              >
                <p className="font-mono text-xs text-white/40">{stage.id}</p>
                <h3 className="mt-2 font-medium">{stage.title}</h3>
                <p className="mt-1 text-sm leading-6 text-white/55">{stage.detail}</p>
                {stage.current ? <p className="mt-3 text-xs text-glow">You are here</p> : null}
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-white/8 px-5 py-8 text-sm text-white/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p>Miku AI</p>
          <p>No provider keys live in this frontend.</p>
        </div>
      </footer>
    </div>
  );
}
