"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { Snow } from "./art";
import { Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8 } from "./scenes";
import type { GiftId } from "@/lib/server/session";

export interface Reveal {
  name: string;
  headline: string;
  lines: string[];
  aside: string[];
  closing: string[];
}

/** Non-sensitive progress only. Gift URLs are never stored. */
export interface Progress {
  scene: number;
  charms: string[];
  wrong: string[];
  solved: boolean;
  monthDone: boolean;
  gifts: GiftId[]; // which gift cards she has unwrapped
}

export interface ServerState {
  loaded: boolean;
  mode: "preview" | "private" | "misconfigured";
  bonus: boolean;
  reveal: Reveal | null;
}

const KEY = "alvina-story-v1";
const SCENES = 8;
const fresh: Progress = { scene: 0, charms: [], wrong: [], solved: false, monthDone: false, gifts: [] };

function load(): Progress {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return fresh;
    const p = JSON.parse(raw) as Partial<Progress>;
    return {
      scene: Math.min(Math.max(Number(p.scene) || 0, 0), SCENES - 1),
      charms: Array.isArray(p.charms) ? p.charms.filter((x) => typeof x === "string") : [],
      wrong: Array.isArray(p.wrong) ? p.wrong.filter((x) => typeof x === "string") : [],
      solved: p.solved === true,
      monthDone: p.monthDone === true,
      gifts: Array.isArray(p.gifts) ? p.gifts.filter((x): x is GiftId => x === "amazon" || x === "sephora") : [],
    };
  } catch {
    return fresh; // storage unavailable or corrupt: just start from the top
  }
}

export function Story() {
  const [p, setP] = useState<Progress>(fresh);
  const [ready, setReady] = useState(false);
  const [server, setServer] = useState<ServerState>({ loaded: false, mode: "preview", bonus: false, reveal: null });

  useEffect(() => {
    setP(load());
    setReady(true);
    fetch("/api/state", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setServer({ loaded: true, mode: d.mode, bonus: d.bonus, reveal: d.reveal }))
      .catch(() => setServer((s) => ({ ...s, loaded: true })));
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      /* storage unavailable: progress simply won't persist */
    }
  }, [p, ready]);

  const patch = useCallback((x: Partial<Progress>) => setP((o) => ({ ...o, ...x })), []);
  const go = useCallback((scene: number) => patch({ scene }), [patch]);
  const next = useCallback(() => setP((o) => ({ ...o, scene: Math.min(o.scene + 1, SCENES - 1) })), []);
  const [confirmReset, setConfirmReset] = useState(false);
  useEffect(() => {
    if (!confirmReset) return;
    const t = setTimeout(() => setConfirmReset(false), 4000);
    return () => clearTimeout(t);
  }, [confirmReset]);
  const resetAll = async () => {
    setConfirmReset(false);
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    await fetch("/api/reset", { method: "POST", cache: "no-store" }).catch(() => {});
    setServer((x) => ({ ...x, bonus: false, reveal: null }));
    setP(fresh);
  };
  const replay = () => setP((o) => ({ ...fresh, gifts: o.gifts })); // revealed gifts stay reachable

  const shared = { p, patch, next, go, server, setServer, replay };

  return (
    <MotionConfig reducedMotion="user">
      <Snow />
      <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col overflow-x-clip px-5 pt-4 pb-10 sm:max-w-lg sm:justify-center">
        <header className="mb-5 flex items-center gap-3">
          <div
            role="progressbar"
            aria-label="Story progress"
            aria-valuemin={1}
            aria-valuemax={SCENES}
            aria-valuenow={p.scene + 1}
            aria-valuetext={`Scene ${p.scene + 1} of ${SCENES}`}
            className="flex flex-1 gap-1.5"
          >
            {Array.from({ length: SCENES }, (_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= p.scene ? "bg-cranberry" : "bg-blush/50"}`} />
            ))}
          </div>
          {p.gifts.length > 0 && p.scene !== SCENES - 1 && (
            <button
              type="button"
              onClick={() => go(SCENES - 1)}
              className="min-h-12 rounded-full bg-white/80 px-4 text-sm font-extrabold ring-2 ring-gold"
            >
              🎁 My gifts
            </button>
          )}
          <button
            type="button"
            onClick={() => (confirmReset ? resetAll() : setConfirmReset(true))}
            aria-label={confirmReset ? "Tap again to confirm starting over" : "Start over from the beginning"}
            className={`min-h-12 min-w-12 rounded-full px-3 text-sm font-extrabold ring-2 ${confirmReset ? "bg-cranberry text-white ring-cranberry" : "bg-white/80 text-plum ring-blush"}`}
          >
            {confirmReset ? "Sure?" : "↺"}
          </button>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center">
          {ready && (
            <AnimatePresence mode="wait">
              {p.scene === 0 && <Scene1 key="s1" {...shared} />}
              {p.scene === 1 && <Scene2 key="s2" {...shared} />}
              {p.scene === 2 && <Scene3 key="s3" {...shared} />}
              {p.scene === 3 && <Scene4 key="s4" {...shared} />}
              {p.scene === 4 && <Scene5 key="s5" {...shared} />}
              {p.scene === 5 && <Scene6 key="s6" {...shared} />}
              {p.scene === 6 && <Scene7 key="s7" {...shared} />}
              {p.scene === 7 && <Scene8 key="s8" {...shared} />}
            </AnimatePresence>
          )}
        </div>
      </main>
    </MotionConfig>
  );
}

export type SceneProps = {
  p: Progress;
  patch: (x: Partial<Progress>) => void;
  next: () => void;
  go: (n: number) => void;
  server: ServerState;
  setServer: React.Dispatch<React.SetStateAction<ServerState>>;
  replay: () => void;
};
