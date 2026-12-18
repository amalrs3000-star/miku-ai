import { aspectOptions, type AspectRatio, type StudioConfig, type ModelOption } from "../../types.ts";
import { Field } from "../ui/Field.tsx";
import { controlClass } from "../ui/styles.ts";

export function Inspector({ config, models, modelId, aspect, duration, seed, onAspect, onDuration, onSeed }: {
  config: StudioConfig; models: ModelOption[]; modelId: string; aspect: AspectRatio;
  duration: number; seed: string; onAspect: (v: AspectRatio) => void;
  onDuration: (v: number) => void; onSeed: (v: string) => void;
}) {
  const options = config.modelKind === "video" ? aspectOptions.filter(v => v !== "1:1") : aspectOptions;
  return (
    <aside className="flex w-full shrink-0 flex-col gap-5 overflow-y-auto rounded-3xl border border-white/10 bg-panel/90 p-5 lg:w-[320px]">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-white/50">Settings</p>
        <h2 className="mt-1 text-lg font-medium">Generation controls</h2>
      </div>
      <Field label="Model" hint={models.find(m => m.id === modelId)?.summary}>
        <div className={controlClass}>{models.find(m => m.id === modelId)?.name}</div>
      </Field>
      <Field label="Aspect ratio">
        <div className="grid grid-cols-3 gap-2">
          {options.map(option => (
            <button key={option} type="button" aria-pressed={aspect === option} onClick={() => onAspect(option)}
              className={`rounded-xl border px-2 py-2 text-sm ${aspect === option
                ? "border-violet bg-violet/30 text-white" : "border-white/10 bg-black/20 text-white/70"}`}>
              {option}
            </button>
          ))}
        </div>
      </Field>
      {config.showDuration ? <Field label="Duration">
        <select className={controlClass} value={duration} onChange={e => onDuration(Number(e.target.value))}>
          {[5, 10, 15].map(n => <option key={n} value={n}>{n} seconds</option>)}
        </select>
      </Field> : <Field label="Seed" hint="Leave blank for a random result.">
        <input className={controlClass} value={seed} inputMode="numeric" placeholder="Random"
          onChange={e => onSeed(e.target.value.replace(/\D/g, "").slice(0, 10))} />
      </Field>}
    </aside>
  );
}
