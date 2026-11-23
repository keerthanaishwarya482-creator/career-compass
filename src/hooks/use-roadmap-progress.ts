import { useCallback, useEffect, useState } from "react";

const storageKey = (slug: string) => `careerpilot:roadmap-progress:${slug}`;

/**
 * Learning progress for one roadmap, saved in this browser.
 * Moves to the user's account once sign-in exists (Phase 2).
 */
export function useRoadmapProgress(slug: string) {
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey(slug));
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      setDone(new Set(Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : []));
    } catch {
      setDone(new Set());
    }
    setReady(true);
  }, [slug]);

  const persist = useCallback(
    (next: Set<string>) => {
      try {
        window.localStorage.setItem(storageKey(slug), JSON.stringify([...next]));
      } catch {
        /* storage full or blocked — progress stays for this visit */
      }
    },
    [slug],
  );

  const toggle = useCallback(
    (id: string) => {
      setDone((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const mark = useCallback(
    (id: string) => {
      setDone((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev).add(id);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const reset = useCallback(() => {
    const next = new Set<string>();
    persist(next);
    setDone(next);
  }, [persist]);

  return { done, ready, toggle, mark, reset };
}
