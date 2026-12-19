import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { readDisplayName, writeDisplayName, readDrafts, writeDrafts } from "../lib/storage.ts";
import { createGeneration, deleteGeneration, getGeneration, listGenerations } from "../lib/api.ts";
import type { GenerationDraft } from "../types.ts";

interface Toast {
  id: string;
  message: string;
}

interface StudioContextValue {
  drafts: GenerationDraft[];
  displayName: string;
  toasts: Toast[];
  addDraft: (draft: Omit<GenerationDraft, "id" | "createdAt" | "status">) => Promise<void>;
  removeDraft: (id: string) => void;
  clearDrafts: () => void;
  setDisplayName: (name: string) => void;
  notify: (message: string) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [ownerSession] = useState(() => Boolean(sessionStorage.getItem("miku.accessToken")));
  const [drafts, setDrafts] = useState<GenerationDraft[]>(() => ownerSession ? [] : readDrafts());
  useEffect(() => {
    if (!ownerSession) return;
    let active = true;
    listGenerations().then((items) => { if (active) setDrafts(items); }).catch((error: Error) => { if (active) console.warn(error.message); });
    return () => { active = false; };
  }, [ownerSession]);
  useEffect(() => {
    if (!ownerSession) writeDrafts(drafts);
  }, [drafts, ownerSession]);
  useEffect(() => {
    const pending = drafts.filter(item => item.status === "queued" || item.status === "processing");
    if (!pending.length) return;
    let active = true;
    let busy = false;
    async function refresh() {
      if (busy) return;
      busy = true;
      const results = await Promise.allSettled(pending.map(item => getGeneration(item.id)));
      if (active) {
        const updates = new Map<string, GenerationDraft>();
        results.forEach(result => {
          if (result.status === "fulfilled" && result.value) updates.set(result.value.id, result.value);
        });
        setDrafts(current => {
          let changed = false;
          const next = current.map(item => {
            const updated = updates.get(item.id);
            if (!updated || (updated.status === item.status && updated.resultUrl === item.resultUrl && updated.error === item.error)) return item;
            changed = true;
            return updated;
          });
          return changed ? next : current;
        });
      }
      busy = false;
    }
    const timer = window.setInterval(refresh, 5000);
    return () => { active = false; window.clearInterval(timer); };
  }, [drafts]);
  const [displayName, setDisplayNameState] = useState(() => readDisplayName());
  const [toasts, setToasts] = useState<Toast[]>([]);

  const value = useMemo<StudioContextValue>(() => {
    return {
      drafts,
      displayName,
      toasts,
      async addDraft(input) {
        const saved = await createGeneration(input);
        setDrafts((current) => [saved, ...current.filter((item) => item.id !== saved.id)].slice(0, 100));
      },
      async removeDraft(id) {
        if (!ownerSession) {
          setDrafts(current => current.filter(draft => draft.id !== id));
          return;
        }
        try { await deleteGeneration(id); setDrafts((current) => current.filter((draft) => draft.id !== id)); }
        catch (error) { setToasts((current) => [...current, { id: crypto.randomUUID(), message: error instanceof Error ? error.message : "Could not remove request." }]); }
      },
      clearDrafts() {
        setDrafts([]);
      },
      setDisplayName(name) {
        const cleaned = name.trim().slice(0, 32) || "Guest";
        writeDisplayName(cleaned);
        setDisplayNameState(cleaned);
      },
      notify(message) {
        const id = crypto.randomUUID();
        setToasts((current) => [...current, { id, message }]);
        window.setTimeout(() => {
          setToasts((current) => current.filter((toast) => toast.id !== id));
        }, 4200);
      },
    };
  }, [drafts, displayName, toasts, ownerSession]);

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio(): StudioContextValue {
  const value = useContext(StudioContext);
  if (!value) {
    throw new Error("useStudio must be used within StudioProvider");
  }
  return value;
}
