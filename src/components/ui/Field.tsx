import type { ReactNode } from "react";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <span className="mb-2 block text-sm text-white/75">{label}</span>
      {children}
      {hint ? <span className="mt-2 block text-xs leading-5 text-white/40">{hint}</span> : null}
    </div>
  );
}
