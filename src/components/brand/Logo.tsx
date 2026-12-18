import { Link } from "react-router-dom";

export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return <img src="/favicon.svg" alt="" className={className} />;
}

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="flex items-center gap-2.5 text-white" aria-label="Miku AI">
      <Mark />
      <span className="text-lg font-semibold tracking-tight">
        Miku <span className="text-glow">AI</span>
      </span>
    </Link>
  );
}
