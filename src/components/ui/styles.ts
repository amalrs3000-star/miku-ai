export const controlClass =
  "w-full rounded-xl border border-white/10 bg-black/35 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-violet/60 focus:ring-2 focus:ring-violet/30";

export const buttonClass = {
  primary:
    "bg-[linear-gradient(120deg,#8d6bff_0%,#3d7dff_55%,#3ad7ff_130%)] text-white shadow-[0_10px_30px_rgba(70,100,255,0.28)] hover:brightness-110",
  ghost: "border border-white/10 bg-white/5 text-white hover:bg-white/10",
  quiet: "text-mist hover:bg-white/5 hover:text-white",
  danger: "border border-rose-300/25 bg-rose-400/10 text-rose-100 hover:bg-rose-400/15",
} as const;
