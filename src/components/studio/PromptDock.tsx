import { Button } from "../ui/Button.tsx";

export function PromptDock({ label, placeholder, prompt, onPrompt, onSubmit, submitting }: {
  label: string; placeholder: string; prompt: string; onPrompt: (v: string) => void;
  onSubmit: () => void; submitting: boolean;
}) {
  return (
    <form className="rounded-3xl border border-white/15 bg-charcoal/95 p-4 shadow-xl"
      onSubmit={e => { e.preventDefault(); onSubmit(); }}>
      <div className="mb-2 flex justify-between text-sm text-white/75">
        <label htmlFor="miku-prompt">{label}</label><span className="font-mono text-xs">{prompt.length}/1200</span>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <textarea id="miku-prompt" value={prompt} required minLength={3} maxLength={1200}
          onChange={e => onPrompt(e.target.value)} placeholder={placeholder}
          className="min-h-24 flex-1 resize-y rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm outline-none focus:border-violet" />
        <Button type="submit" disabled={submitting} className="h-12 px-7">{submitting ? "Submitting…" : "Generate"}</Button>
      </div>
      <p className="mt-2 text-xs text-white/50">Generation uses WaveSpeed credits.</p>
    </form>
  );
}
