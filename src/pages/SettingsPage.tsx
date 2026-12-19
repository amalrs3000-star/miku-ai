import { useState } from "react";
import { useStudio } from "../context/StudioContext.tsx";
import { Button } from "../components/ui/Button.tsx";
import { controlClass } from "../components/ui/styles.ts";

export function SettingsPage() {
  const { displayName, setDisplayName, clearDrafts, drafts, notify } = useStudio();
  const [name, setName] = useState(displayName);
  const [token, setToken] = useState(() => sessionStorage.getItem("miku.accessToken") || "");

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6 md:px-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
        <p className="mt-2 text-sm leading-6 text-white/55">
          Preferences stay in this browser. There is no account record yet.
        </p>
      </div>
      <section className="rounded-3xl border border-white/10 bg-panel/80 p-5">
        <h3 className="font-medium">Owner access (optional)</h3>
        <p className="mt-1 text-sm text-white/60">Guests can generate without a token. Owners can enter their token to view server history.</p>
        <input type="password" autoComplete="off" className={`${controlClass} mt-4`} value={token}
          onChange={event => setToken(event.target.value)} />
        <Button className="mt-4" onClick={() => {
          if (token.trim()) sessionStorage.setItem("miku.accessToken", token.trim());
          else sessionStorage.removeItem("miku.accessToken");
          notify("Studio access saved for this browser session. Refresh to load history.");
        }}>Save access</Button>
      </section>
      <section className="rounded-3xl border border-white/10 bg-panel/80 p-5">
        <h3 className="font-medium">Display name</h3>
        <p className="mt-1 text-sm text-white/50">Shown in the studio header. Not a login.</p>
        <input className={`${controlClass} mt-4`} value={name} maxLength={32} onChange={(event) => setName(event.target.value)} />
        <Button
          className="mt-4"
          onClick={() => {
            setDisplayName(name);
            notify("Display name saved on this device.");
          }}
        >
          Save name
        </Button>
      </section>
      <section className="rounded-3xl border border-white/10 bg-panel/80 p-5">
        <h3 className="font-medium">Local drafts</h3>
        <p className="mt-1 text-sm leading-6 text-white/50">
          {drafts.length} request{drafts.length === 1 ? "" : "s"} shown in this session. Clearing this view does not delete
          generated media from WaveSpeed.
        </p>
        <Button
          variant="danger"
          className="mt-4"
          onClick={() => {
            clearDrafts();
            notify("Local drafts cleared.");
          }}
        >
          Clear drafts
        </Button>
      </section>
      <section className="rounded-3xl border border-white/10 bg-white/4 p-5 text-sm leading-6 text-white/60">
        <h3 className="font-medium text-white">What this build includes</h3>
        <p className="mt-2">
          Stage 1 is the interface: navigation, generation desks, templates, a local library, and plan layouts. The
          FastAPI backend, database auth, model calls, file storage, and credit billing come after this.
        </p>
      </section>
    </div>
  );
}
