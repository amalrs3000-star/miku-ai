import { ButtonLink } from "../components/ui/Button.tsx";

export function NotFoundPage() {
  return (
    <div className="mesh grid min-h-dvh place-items-center bg-ink px-6 text-center text-white">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-white/40">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">That path is not in the studio.</h1>
        <div className="mt-6 flex justify-center">
          <ButtonLink to="/app">Back to overview</ButtonLink>
        </div>
      </div>
    </div>
  );
}
