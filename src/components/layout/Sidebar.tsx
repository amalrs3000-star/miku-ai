import { NavLink } from "react-router-dom";
import { Logo } from "../brand/Logo.tsx";
import { navItems } from "./nav.ts";
import { useStudio } from "../../context/StudioContext.tsx";

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { drafts } = useStudio();

  return (
    <>
      <button
        type="button"
        aria-label="Close navigation"
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden ${open ? "block" : "hidden"}`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-white/8 bg-charcoal/95 backdrop-blur-xl transition-transform md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center px-5">
          <Logo to="/app" />
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4" aria-label="Studio">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    isActive
                      ? "bg-white/8 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                      : "text-mist hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`h-[18px] w-[18px] ${isActive ? "text-glow" : ""}`} />
                    <span className="flex-1">{item.label}</span>
                    {item.to === "/app/library" && drafts.length > 0 ? (
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/80">
                        {drafts.length}
                      </span>
                    ) : null}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
