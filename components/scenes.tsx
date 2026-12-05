"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cafeName, copy, giftAmounts, MAX_GUESSES, MONTHS, suspects } from "@/config/story";
import { celebrate } from "@/lib/celebrate";
import { Alvina, Candle, CrownShape, HeartShape, Pip, StarShape } from "./art";
import { ChaiCup, FairyLights, GlowBuddy, MysteryHand, Nishant, ParcelBuddy, Portrait, Steam, Tree } from "./chai";
import { Bubble, Button, Heading, PipSays, Scene, Sparkles } from "./ui";
import type { SceneProps } from "./Story";

const post = async (url: string, data: unknown) => {
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    cache: "no-store",
  });
  return { ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) };
};

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5 },
});

/* ============ SCENE 1: A SUSPICIOUS DELIVERY ============ */
export function Scene1({ next }: SceneProps) {
  const c = copy.scene1;
  const [open, setOpen] = useState(false);
  const [pip, setPip] = useState(false);
  return (
    <Scene id="s1">
      <Heading>{c.heading}</Heading>
      <p>{c.text}</p>

      <div className="relative mt-2 h-56 w-full max-w-xs">
        <motion.button
          type="button"
          aria-label={pip ? "Pip, delivery helper" : "Pip the penguin peeks from behind the envelope. Tap him."}
          onClick={() => setPip(true)}
          className="absolute -top-2 right-2 z-0 rounded-2xl"
          animate={{ y: [0, -6, 0], rotate: [4, -3, 4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scale: 1.15 }}
        >
          <Pip className="h-24 w-20" />
        </motion.button>

        <motion.button
          type="button"
          aria-pressed={open}
          aria-label={open ? "Envelope addressed to Alvina, open" : "Envelope addressed to Alvina. Tap to open."}
          onClick={() => setOpen((o) => !o)}
          className="absolute inset-x-4 bottom-0 z-10 h-40 rounded-2xl"
          animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scale: 0.96 }}
        >
          <div className="relative h-full w-full rounded-2xl bg-[#fde2ec] shadow-soft ring-2 ring-white">
            <motion.div
              className="absolute inset-x-5 top-2 flex h-28 items-center justify-center rounded-lg bg-white px-2 text-center shadow-sm"
              animate={{ y: open ? -46 : 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
            >
              <span className="text-sm font-bold text-plum/70">{open ? "Psst. Keep going…" : ""}</span>
            </motion.div>
            <div className="absolute inset-x-0 bottom-0 h-3/4 rounded-b-2xl bg-[#f9cddd]" style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }} />
            <motion.div
              className="absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-2xl bg-blush"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 5 }}
              transition={{ duration: 0.5 }}
            />
            <div className="absolute inset-x-0 bottom-5 z-10 text-center">
              <p className="text-xs font-bold tracking-widest text-plum/60 uppercase">To</p>
              <p className="text-2xl font-extrabold text-plum" style={{ fontFamily: "cursive" }}>Alvina</p>
            </div>
            <HeartShape className="absolute top-[38%] left-1/2 z-10 h-8 w-8 -translate-x-1/2" />
          </div>
        </motion.button>
      </div>

      <PipSays className="w-full">{pip ? c.pipTap : c.pipHint}</PipSays>
      <Button onClick={next}>{c.button}</Button>
    </Scene>
  );
}

/* ============ SCENE 2: THE CAFÉ ============ */
export function Scene2({ next }: SceneProps) {
  const c = copy.scene2;
  const [pulled, setPulled] = useState(false);
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setPulled(true), 6000);
    return () => clearTimeout(t);
  }, []);
  const back = suspects.slice(0, 4);
  const front = suspects.slice(4);
  return (
    <Scene id="s2">
      <Heading className="sr-only">Seven friends, one very popular chai</Heading>
      <div className="relative w-full max-w-sm">
        <div className="mx-auto -mb-1 w-fit rounded-xl bg-plum px-4 py-1.5 text-center shadow-soft ring-2 ring-gold">
          <p className="text-[0.7rem] leading-none font-bold tracking-widest text-gold uppercase">☕ chai · samosa · gossip</p>
          <p className="text-lg leading-tight font-extrabold text-paper" style={{ fontFamily: "cursive" }}>{cafeName}</p>
        </div>
        <FairyLights />
        <motion.button
          type="button"
          aria-label="A little star. Tap for sparkles."
          onClick={() => { setBurst((b) => b + 1); celebrate(); }}
          className="absolute top-6 right-1 z-20 rounded-full"
          animate={{ rotate: [0, 12, -12, 0], y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          whileTap={{ scale: 1.3 }}
        >
          <StarShape className="h-12 w-12 drop-shadow" />
        </motion.button>
        <div className="-mt-1 flex justify-center gap-1">
          {back.map((s) => <Portrait key={s.id} s={s} className="h-[4.5rem] w-[4.5rem]" />)}
        </div>
        <div className="relative -mt-3 rounded-[50%] bg-gradient-to-b from-[#e7c9a5] to-[#d3a97a] px-3 pt-3 pb-8 shadow-soft ring-2 ring-white">
          <div className="flex items-end justify-around">
            {suspects.slice(0, 3).map((s) => <ChaiCup key={s.id} className="h-11 w-11" />)}
            <motion.button
              type="button"
              aria-label="Alvina’s chai cup. Tap it."
              onClick={() => { setBurst((b) => b + 1); celebrate(); }}
              animate={{ scale: pulled ? 1.45 : 1, y: pulled ? 14 : 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 12 }}
              whileTap={{ scale: 1.2 }}
              className="relative -mx-1 rounded-full"
            >
              <ChaiCup gold className="h-14 w-14" />
              <Steam className="-top-5 left-0 w-full" />
              <Sparkles burst={burst} />
            </motion.button>
            {suspects.slice(3).map((s) => <ChaiCup key={s.id} className="h-11 w-11" />)}
          </div>
        </div>
        <div className="relative z-10 -mt-7 flex items-end justify-center gap-1">
          <Portrait s={front[0]} className="h-20 w-20" />
          <Alvina className="h-[min(30dvh,240px)]" tapLabel="Alvina. Tap to say hi." />
          <Portrait s={front[1]} className="h-20 w-20" />
        </div>
      </div>
      <div className="min-h-[10rem] space-y-1.5 text-lg">
        <motion.p {...fade(0.3)}>{c.lines[0]}</motion.p>
        <motion.p {...fade(1.6)} className="text-xl font-extrabold text-cranberry">{c.lines[1]}</motion.p>
        <motion.p {...fade(3.2)}>{c.lines[2]}</motion.p>
        <motion.p {...fade(4.4)}>{c.lines[3]}</motion.p>
        <motion.p {...fade(5.6)} className="font-extrabold text-cranberry">{c.lines[4]}</motion.p>
      </div>
      <p className="text-sm text-plum/70">{c.hint}</p>
      <Button onClick={next}>{c.button}</Button>
    </Scene>
  );
}

/* ============ SCENE 3: JUST ONE TINY SIP ============ */
export function Scene3({ next }: SceneProps) {
  const c = copy.scene3;
  const [sips, setSips] = useState(0);
  const levels = [1, 0.7, 0.35, 0.35];
  const label = sips === 0 ? "Your chai cup. Tap it." : sips < 3 ? "Your chai cup. Tap again." : "Your chai cup, nearly empty.";
  return (
    <Scene id="s3">
      <Heading className="sr-only">Just one tiny sip</Heading>
      <div className="relative flex w-full max-w-sm items-end justify-center gap-1">
        <motion.div animate={{ rotate: sips > 0 ? -5 : 0, x: sips > 0 ? -8 : 0 }} transition={{ type: "spring", stiffness: 120, damping: 10 }}>
          <Alvina className="h-[min(30dvh,250px)]" />
        </motion.div>
        <AnimatePresence>
          {sips > 0 && sips < 3 && (
            <motion.span
              key="eyes"
              aria-hidden
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute -top-2 left-[4%] rounded-full bg-white px-2 py-1 text-xl shadow-soft"
            >
              👀
            </motion.span>
          )}
        </AnimatePresence>
        <div className="relative mb-6 h-32 w-36 shrink-0">
          <motion.button
            type="button"
            aria-label={label}
            onClick={() => sips < 3 && setSips((s) => s + 1)}
            whileTap={{ scale: 0.92 }}
            animate={sips === 0 ? { y: [0, -4, 0] } : { rotate: [0, -4, 4, 0] }}
            transition={sips === 0 ? { duration: 2.4, repeat: Infinity } : { duration: 0.5 }}
            key={sips}
            className="absolute inset-0 rounded-3xl"
          >
            <ChaiCup level={levels[sips]} className="h-full w-full" />
          </motion.button>
          <Steam className="-top-5 left-0 w-3/4" />
          <AnimatePresence>
            {sips > 0 && sips < 3 && (
              <motion.div
                key="hand"
                aria-hidden
                initial={{ x: 140, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 160, opacity: 0 }}
                transition={{ type: "spring", stiffness: 90, damping: 14 }}
                className="pointer-events-none absolute top-1 left-6 z-10"
              >
                <MysteryHand />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div aria-live="polite" className="min-h-14 w-full max-w-sm">
        {sips === 0 && <p className="font-semibold text-plum/70">{c.hint}</p>}
        {sips >= 1 && sips <= 2 && (
          <Bubble key={sips} className="text-xl">“{c.steps[sips - 1]}”</Bubble>
        )}
      </div>

      <AnimatePresence>
        {sips >= 3 && (
          <motion.div
            initial={{ y: 40, opacity: 0, rotate: 4 }}
            animate={{ y: 0, opacity: 1, rotate: -1.5 }}
            transition={{ type: "spring", stiffness: 90, damping: 14 }}
            className="w-full max-w-sm rounded-xl bg-white p-4 text-left shadow-soft ring-2 ring-gold/60"
            style={{ backgroundImage: "repeating-linear-gradient(transparent 0 27px, rgba(247,183,207,.35) 27px 28px)" }}
          >
            <p className="text-lg font-bold leading-7">{c.noteLines[0]}</p>
            <p className="text-lg font-bold leading-7 text-cranberry">{c.noteLines[1]}</p>
            <p className="mt-2 text-right text-lg font-extrabold" style={{ fontFamily: "cursive" }}>{c.signature}</p>
            <p className="mt-2 rounded-lg bg-pine px-2 py-1 text-center text-sm font-extrabold">🔎 {c.clue}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <Button onClick={next} disabled={sips < 3}>{c.button}</Button>
    </Scene>
  );
}

/* ============ SCENE 4: THE ALVINA APPRECIATION COMMITTEE ============ */
const CHARM_ICON: Record<string, React.ReactNode> = {
  heart: <HeartShape className="h-12 w-12" />,
  star: <StarShape className="h-12 w-12" />,
  crown: <CrownShape className="h-12 w-12" />,
};

export function Scene4({ p, patch, next }: SceneProps) {
  const c = copy.scene4;
  const [active, setActive] = useState<string | null>(p.charms.at(-1) ?? null);
  const note = c.charms.find((x) => x.id === active)?.note;
  const tap = (id: string) => {
    setActive(id);
    if (!p.charms.includes(id)) patch({ charms: [...p.charms, id] });
  };
  return (
    <Scene id="s4">
      <Heading>{c.heading}</Heading>
      <div className="flex w-full max-w-xs items-end justify-center gap-1">
        <div className="flex flex-col gap-3">
          {c.charms.slice(0, 1).map((ch) => <Charm key={ch.id} ch={ch} done={p.charms.includes(ch.id)} active={active === ch.id} onTap={() => tap(ch.id)} />)}
        </div>
        <Alvina className="h-[min(32dvh,260px)]" />
        <div className="flex flex-col gap-3">
          {c.charms.slice(1).map((ch) => <Charm key={ch.id} ch={ch} done={p.charms.includes(ch.id)} active={active === ch.id} onTap={() => tap(ch.id)} />)}
        </div>
      </div>
      <div aria-live="polite" className="min-h-16 w-full rounded-2xl bg-white/85 px-4 py-3 text-lg font-bold shadow-soft ring-1 ring-blush/60">
        {note ?? <span className="font-semibold text-plum/70">{c.prompt}</span>}
      </div>
      <PipSays className="w-full">{c.pip}</PipSays>
      <Button onClick={next}>{c.button}</Button>
    </Scene>
  );
}

function Charm({ ch, done, active, onTap }: { ch: { id: string; label: string }; done: boolean; active: boolean; onTap: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onTap}
      aria-label={`${ch.label} charm${done ? ", opened" : ""}`}
      aria-pressed={active}
      whileTap={{ scale: 0.85, rotate: -8 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 2.4 + ch.label.length * 0.2, repeat: Infinity, ease: "easeInOut" }}
      className={`grid h-16 w-16 place-items-center rounded-full bg-white shadow-soft ring-2 ${active ? "ring-cranberry" : done ? "ring-gold" : "ring-blush"}`}
    >
      {CHARM_ICON[ch.id] ?? <StarShape className="h-12 w-12" />}
    </motion.button>
  );
}

/* ============ SCENE 5: WHO IS YOUR SECRET SANTA? ============ */
export function Scene5({ p, patch, next, server, setServer }: SceneProps) {
  const c = copy.scene5;
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ message: string; hint: string } | null>(null);
  const [error, setError] = useState("");
  const [down, setDown] = useState(false);
  const revealed = p.solved || p.wrong.length >= MAX_GUESSES;

  // Third wrong guess (or a refresh mid-reveal): the culprit comes out on their own.
  useEffect(() => {
    if (revealed && !p.solved) {
      const t = setTimeout(() => { patch({ solved: true }); celebrate("big"); }, 1300);
      return () => clearTimeout(t);
    }
  }, [revealed, p.solved, patch]);

  useEffect(() => {
    if (!p.solved) return;
    const t = setTimeout(() => setDown(true), 900);
    return () => clearTimeout(t);
  }, [p.solved]);

  const pick = async (id: string) => {
    if (busy || revealed || p.wrong.includes(id)) return;
    setBusy(true);
    setError("");
    const attempt = p.wrong.length + 1;
    try {
      const r = await post("/api/guess", { guess: id, attempt });
      if (!r.ok) throw new Error();
      if (r.data.reveal) setServer((s) => ({ ...s, reveal: r.data.reveal }));
      if (r.data.correct) {
        patch({ solved: true });
        celebrate("big");
      } else {
        patch({ wrong: [...p.wrong, id] });
        setMsg(c.wrong[Math.min(attempt, c.wrong.length) - 1]);
      }
    } catch {
      setError(copy.scene8.errorRetry);
    } finally {
      setBusy(false);
    }
  };

  if (p.solved) {
    const r = server.reveal;
    const lines = r?.lines ?? [];
    return (
      <Scene id="s5r">
        <Heading>{r?.headline ?? "…"}</Heading>
        <div className="relative">
          <Nishant full cupUp={!down} className="h-[min(34dvh,280px)]" />
          <Sparkles burst={down ? 1 : 0} />
        </div>
        <div className="space-y-1.5 text-xl">
          {lines.map((l, i) => (
            <motion.p
              key={l}
              {...fade(1.4 + i * 0.8)}
              className={i === lines.length - 1 ? "text-2xl font-extrabold text-cranberry" : ""}
            >
              {l}
            </motion.p>
          ))}
        </div>
        <motion.div {...fade(1.4 + lines.length * 0.8)} className="space-y-1 text-base text-plum/80">
          {r?.aside?.map((l) => <p key={l}>{l}</p>)}
        </motion.div>
        <Button onClick={next}>{c.button}</Button>
      </Scene>
    );
  }

  const left = MAX_GUESSES - p.wrong.length;
  return (
    <Scene id="s5">
      <Heading>{c.heading}</Heading>
      <p className="text-xl font-extrabold">{c.prompt}</p>
      <p className="text-balance font-semibold">{c.clue}</p>
      <ul className="grid w-full max-w-sm grid-cols-2 gap-3">
        {suspects.map((s) => {
          const wrong = p.wrong.includes(s.id);
          return (
            <li key={s.id} className="[perspective:700px]">
              <motion.button
                type="button"
                onClick={() => pick(s.id)}
                aria-disabled={wrong || busy}
                aria-label={wrong ? `${s.name}, innocent. Already guessed.` : `Guess ${s.name}`}
                className="relative block h-36 w-full rounded-3xl"
                animate={{ rotateY: wrong ? 180 : 0 }}
                transition={{ duration: 0.55 }}
                whileTap={wrong ? undefined : { scale: 0.94 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <span className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-white shadow-soft ring-2 ring-blush">
                  <Portrait s={s} className="h-[4.25rem] w-[4.25rem]" />
                  <ChaiCup face={false} className="-mt-5 h-12 w-12" />
                  <span className="-mt-1 text-lg leading-tight font-extrabold">{s.name}</span>
                </span>
                <span
                  className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-pine shadow-soft ring-2 ring-gold"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <Portrait s={s} mood="innocent" className="h-[4.25rem] w-[4.25rem]" />
                  <span className="text-base font-extrabold">{s.name}</span>
                  <span className="text-sm font-bold text-plum/70">{c.innocent} ✓</span>
                </span>
              </motion.button>
            </li>
          );
        })}
      </ul>
      <p className="text-sm font-semibold text-plum/70">{c.guessesLeft(left)}</p>
      <div aria-live="polite" className="min-h-14 w-full">
        {error ? (
          <p role="alert" className="font-bold text-cranberry">{error}</p>
        ) : msg ? (
          <PipSays className="w-full">
            <span className="block font-extrabold">{msg.message}</span>
            {msg.hint && <span className="mt-1 block">💡 {msg.hint}</span>}
          </PipSays>
        ) : null}
      </div>
    </Scene>
  );
}

/* ============ SCENE 6: A LITTLE SOMETHING JUST FOR HER ============ */
export function Scene6({ next }: SceneProps) {
  const c = copy.scene6;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <Scene id="s6">
      <Heading className="sr-only">A little something just for her</Heading>
      <div className="relative flex h-44 w-full max-w-sm items-end justify-center overflow-hidden rounded-[50%] bg-gradient-to-b from-[#e7c9a5] to-[#d3a97a] pb-5 shadow-soft ring-2 ring-white">
        <motion.button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Little envelope, open" : "A tiny envelope slides across the table. Tap to open."}
          onClick={() => setOpen((o) => !o)}
          initial={{ x: -260, rotate: -8 }}
          animate={{ x: 0, rotate: open ? 0 : -3 }}
          transition={{ type: "spring", stiffness: 60, damping: 14 }}
          whileTap={{ scale: 0.94 }}
          className="relative h-24 w-40 rounded-lg"
        >
          <span className="absolute inset-0 rounded-lg bg-[#fde2ec] shadow-soft ring-2 ring-white" />
          <motion.span
            className="absolute inset-x-3 top-2 h-16 rounded bg-white shadow-sm"
            animate={{ y: open ? -34 : 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 14 }}
          />
          <span className="absolute inset-x-0 bottom-0 h-3/4 rounded-b-lg bg-[#f9cddd]" style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }} />
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-lg bg-blush"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 5 }}
            transition={{ duration: 0.5 }}
          />
          <HeartShape className="absolute top-[34%] left-1/2 z-10 h-7 w-7 -translate-x-1/2" />
        </motion.button>
        <span aria-hidden className="absolute bottom-3 left-8"><ChaiCup className="h-12 w-12" /></span>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm space-y-2 rounded-xl bg-white p-4 text-left shadow-soft ring-2 ring-gold/60"
            style={{ backgroundImage: "repeating-linear-gradient(transparent 0 27px, rgba(247,183,207,.35) 27px 28px)" }}
          >
            <p className="text-lg leading-7 font-bold">{c.lines[0]}</p>
            <p className="text-lg leading-7">{c.lines[1]}</p>
            <p className="text-lg leading-7 font-extrabold text-cranberry">{c.lines[2]}</p>
          </motion.div>
        ) : (
          <p key="hint" className="font-semibold text-plum/70">{c.hint}</p>
        )}
      </AnimatePresence>
      <PipSays className="w-full">{c.pip}</PipSays>
      <Button onClick={next}>{c.button}</Button>
    </Scene>
  );
}

/* ============ SCENE 7: DECEMBER DESERVES EXTRA CELEBRATION ============ */
const MONTH_TINT = ["bg-[#FFF0F6]", "bg-pine/70", "bg-[#FFF6DC]", "bg-[#F3E8FA]"];

function Present({ color, ribbon, label, delay }: { color: string; ribbon: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ scale: 0, y: 30, rotate: -10 }}
      animate={{ scale: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 160, damping: 11, delay }}
      className="flex flex-col items-center gap-1"
    >
      <div className="relative h-16 w-20 rounded-lg ring-2 ring-white" style={{ background: color }}>
        <span className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2" style={{ background: ribbon }} />
        <span className="absolute inset-x-0 top-3 h-3" style={{ background: ribbon }} />
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xl" style={{ color: ribbon }}>✿</span>
      </div>
      <span className="max-w-24 text-sm leading-tight font-extrabold">{label}</span>
    </motion.div>
  );
}

export function Scene7({ p, patch, next, setServer }: SceneProps) {
  const c = copy.scene7;
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const choose = async (i: number) => {
    if (busy) return;
    setBusy(true);
    try {
      const r = await post("/api/month", { month: i + 1 });
      if (!r.ok) throw new Error();
      if (r.data.correct) {
        setNote("");
        patch({ monthDone: true });
        setServer((s) => ({ ...s, bonus: true }));
        celebrate("big");
      } else {
        setNote(c.wrongMonth);
      }
    } catch {
      setNote(copy.scene8.errorRetry);
    } finally {
      setBusy(false);
    }
  };

  if (p.monthDone) {
    return (
      <Scene id="s7d">
        <Heading>{c.found[0]}</Heading>
        <div className="flex items-end justify-center gap-4">
          <Candle className="h-24 w-12" />
          <motion.div animate={{ rotate: [-6, 6, -6], scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity }}>
            <StarShape className="h-20 w-20" />
          </motion.div>
          <Tree className="h-24 w-[4.5rem]" />
        </div>
        <p className="text-balance text-lg font-bold">{c.found[1]}</p>
        <motion.div
          initial={{ scale: 2.4, rotate: -18, opacity: 0 }}
          animate={{ scale: 1, rotate: -4, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.4 }}
          className="flex items-center gap-2 rounded-xl border-4 border-double border-cranberry bg-white/80 px-4 py-2 text-lg font-black tracking-wide text-cranberry shadow-soft"
        >
          <Pip className="h-12 w-10" /> {c.stamp}
        </motion.div>
        <div className="flex items-end justify-center gap-6">
          <Present color="#C82E45" ribbon="#D6AF57" label={c.presents[0]} delay={1.1} />
          <Present color="#F7B7CF" ribbon="#fff" label={c.presents[1]} delay={1.8} />
        </div>
        <motion.p {...fade(2.6)} className="text-xl font-extrabold text-cranberry">{c.both}</motion.p>
        <motion.p {...fade(3.1)} className="text-base">{c.after}</motion.p>
        <Button onClick={next}>{c.button}</Button>
      </Scene>
    );
  }

  return (
    <Scene id="s7">
      <div className="flex items-center gap-3">
        <Heading className="text-left">{c.heading}</Heading>
        <Tree className="h-24 w-[4.5rem] shrink-0" />
      </div>
      <div role="group" aria-label="Months" className="relative w-full max-w-sm rounded-3xl bg-white p-3 pt-6 shadow-soft ring-2 ring-blush">
        <div aria-hidden className="absolute -top-3 right-0 left-0 flex justify-around px-8">
          <span className="h-6 w-2.5 rounded-full bg-plum/80" /><span className="h-6 w-2.5 rounded-full bg-plum/80" /><span className="h-6 w-2.5 rounded-full bg-plum/80" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {MONTHS.map((m, i) => (
            <motion.button
              key={m}
              type="button"
              onClick={() => choose(i)}
              aria-label={m}
              whileTap={{ scale: 0.9, rotate: -3 }}
              className={`relative min-h-14 rounded-2xl py-3 text-base font-extrabold ring-1 ring-blush ${MONTH_TINT[i % 4]}`}
            >
              {m.slice(0, 3)}
              <span aria-hidden className="absolute -top-1 -right-1 text-xs">{["🌸", "💗", "🌷", "✨"][i % 4]}</span>
              {i === 11 && (
                <motion.span aria-hidden className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-base" animate={{ y: [0, -3, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>🎂</motion.span>
              )}
            </motion.button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="min-h-14 w-full">{note && <Bubble>{note}</Bubble>}</div>
    </Scene>
  );
}

/* ============ SCENE 8: HER GIFTS BLOOM OUT OF THE CHAI CUPS ============ */
type GiftResult = { id: "amazon" | "sephora"; live: boolean; url: string | null };

export function Scene8({ p, patch, server, go, replay }: SceneProps) {
  const c = copy.scene8;
  const [step, setStep] = useState<"cups" | "gifts">(p.gifts.length ? "gifts" : "cups");
  const [gifts, setGifts] = useState<GiftResult[]>([]);
  const [invitePrompt, setInvitePrompt] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const fetched = useRef(false);

  async function unwrap(silent = false) {
    setBusy(true);
    setError("");
    try {
      const r = await post("/api/gifts", { choice: "both" });
      if (!r.ok) throw new Error(String(r.status));
      const list = r.data.gifts as GiftResult[];
      setGifts(list);
      setInvitePrompt(r.data.needsInvite === true);
      patch({ gifts: list.map((g) => g.id) });
      setStep("gifts");
      if (!silent) celebrate("big");
    } catch (e) {
      setError(e instanceof Error && e.message === "403" ? c.needMonth : c.errorRetry);
      if (silent) setStep("cups");
    } finally {
      setBusy(false);
    }
  }

  // Returning visitors: refetch the links for gifts she already unwrapped.
  useEffect(() => {
    if (step !== "gifts" || fetched.current || gifts.length || !p.gifts.length) return;
    fetched.current = true;
    unwrap(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  if (step === "cups") {
    const locked = server.loaded && !server.bonus;
    return (
      <Scene id="s8a">
        <Heading>{c.cupsHeading}</Heading>
        <div className="flex items-end justify-center gap-4">
          {[0, 1].map((i) => (
            <motion.button
              key={i}
              type="button"
              aria-label={i ? "Second chai cup. Tap to open." : "First chai cup. Tap to open."}
              disabled={busy || locked}
              onClick={() => unwrap()}
              animate={busy ? { scale: [1, 1.2, 0.9], rotate: [0, -8, 8] } : { y: [0, -6, 0] }}
              transition={{ duration: busy ? 0.6 : 2.4, repeat: busy ? 0 : Infinity, delay: i * 0.4 }}
              whileTap={{ scale: 0.9 }}
              className="relative rounded-3xl disabled:opacity-60"
            >
              <ChaiCup gold={i === 1} className="h-32 w-32" />
              <Steam className="-top-4 left-0 w-full" />
            </motion.button>
          ))}
        </div>
        <p className="font-semibold text-plum/70">{c.tapCups}</p>
        {locked && (
          <>
            <p role="status" className="font-bold text-cranberry">{c.needMonth}</p>
            <Button variant="ghost" onClick={() => go(6)}>{c.goPickMonth}</Button>
          </>
        )}
        {error && <p role="alert" className="font-bold text-cranberry">{error}</p>}
        <Button disabled={busy || locked} onClick={() => unwrap()}>{c.unwrap}</Button>
      </Scene>
    );
  }

  const list: GiftResult[] = gifts.length ? gifts : p.gifts.map((id) => ({ id, live: false, url: null }));
  const loading = !gifts.length;
  const closing = server.reveal?.closing ?? [c.closingFallback];
  return (
    <Scene id="s8b">
      <Heading>{c.finalHeading}</Heading>
      {gifts.some((g) => !g.live) && <p role="note" className="rounded-xl bg-pine px-3 py-2 text-base font-semibold">{invitePrompt ? c.inviteNote : c.previewNote}</p>}
      <ul className="flex w-full flex-col gap-4">
        {list.map((g, i) => <GiftCard key={g.id} g={g} index={i} loading={loading} />)}
      </ul>
      {error && <p role="alert" className="font-bold text-cranberry">{error}</p>}
      <p className="text-sm text-plum/70">{c.retailerNote}</p>
      <div className="mt-1 space-y-1.5 text-lg">
        {closing.map((l, i) => (
          <p key={l} className={i === closing.length - 1 ? "font-extrabold text-cranberry" : i === 0 ? "font-bold" : ""}>{l}</p>
        ))}
      </div>
      <motion.div {...fade(1.8)} className="flex w-full max-w-sm items-end gap-2">
        <Nishant cupUp={false} cheeky className="h-24 w-24 shrink-0" />
        <Bubble tone="gold" className="mb-4 flex-1 rounded-bl-sm text-left">{c.ps}</Bubble>
      </motion.div>
      <Button variant="ghost" onClick={replay}>{c.replay}</Button>
    </Scene>
  );
}

function GiftCard({ g, index, loading }: { g: GiftResult; index: number; loading: boolean }) {
  const c = copy.scene8;
  const isAmazon = g.id === "amazon";
  const amount = giftAmounts[g.id];
  const label = isAmazon ? c.openAmazon : c.openSephora;
  const title = isAmazon ? "Your Little-Things Parcel" : "Your Little Glow-Up";
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.3, y: 60 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: index ? 1 : -1 }}
      transition={{ delay: 0.15 + index * 0.35, type: "spring", stiffness: 110, damping: 12 }}
      className={`relative overflow-hidden rounded-[2rem] p-5 text-left shadow-soft ring-2 ring-white ${isAmazon ? "bg-gradient-to-br from-[#fff1cf] to-[#F6DFA6]" : "bg-gradient-to-br from-[#fde2ec] to-[#F7B7CF]"}`}
    >
      <span aria-hidden className="pointer-events-none absolute inset-2 rounded-[1.6rem] border-2 border-dashed border-white/80" />
      <span aria-hidden className="absolute top-3 right-4 text-lg">{isAmazon ? "✦" : "♥"}</span>
      <div className="relative flex items-center gap-3">
        <motion.div animate={{ rotate: [-4, 4, -4], y: [0, -4, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
          {isAmazon ? <ParcelBuddy className="h-24 w-24 shrink-0" /> : <GlowBuddy className="h-24 w-24 shrink-0" />}
        </motion.div>
        <div className="min-w-0">
          <p className="text-xl leading-tight font-black">{title}</p>
          <p className="text-sm font-extrabold tracking-wide text-plum/70">{isAmazon ? "Amazon eGift" : "Sephora eGift"}</p>
          {amount && <p className="text-lg font-extrabold text-cranberry">{amount}</p>}
          {!g.live && !loading && <span className="mt-1 inline-block rounded-full bg-white px-3 py-0.5 text-xs font-extrabold text-cranberry">{c.previewBadge}</span>}
        </div>
      </div>
      <p className="relative mt-3 mb-3 text-base font-semibold">{c.blurbs[g.id]}</p>
      {g.live && g.url ? (
        <a
          href={g.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-flex min-h-12 items-center justify-center rounded-full bg-cranberry px-6 py-3 font-extrabold text-white shadow-soft"
        >
          {label} ↗
        </a>
      ) : (
        <button type="button" disabled className="relative min-h-12 cursor-not-allowed rounded-full bg-white/70 px-6 py-3 font-extrabold text-plum/60">
          {loading ? "Loading…" : `${label} (preview)`}
        </button>
      )}
    </motion.li>
  );
}
