import { useLocation } from "react-router-dom";
import { useStudio } from "../../context/StudioContext.tsx";
import { IconMenu } from "../icons.tsx";
import { navItems } from "./nav.ts";

export function TopBar({ onMenu }: { onMenu: () => void }) {
  const { pathname } = useLocation();
  const { displayName } = useStudio();
  const current = navItems.find((item) => (item.end ? pathname === item.to : pathname.startsWith(item.to)));
  const title = current?.label ?? "Studio";

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-white/8 px-4 md:px-6">
      <button
        type="button"
        className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white md:hidden"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        <IconMenu className="h-5 w-5" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-white/45">Miku studio</p>
        <h1 className="truncate text-base font-medium tracking-tight">{title}</h1>
      </div>
      <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-glow" />
        Creative studio
      </div>
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 py-1 pr-3 pl-1">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(140deg,#b287ff,#71ead6)] text-xs font-semibold">
          {displayName.slice(0, 1).toUpperCase()}
        </span>
        <span className="max-w-28 truncate text-sm text-white/85">{displayName}</span>
      </div>
    </header>
  );
}
