"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { friendImage, suspects } from "@/config/story";

type Suspect = (typeof suspects)[number];
type Look = Pick<Suspect, "hair" | "style" | "skin" | "shirt">;

/* ---------- Friend: little cartoon head & shoulders ---------- */
export function Friend({ look, className = "h-20 w-20", mood = "smile" }: { look: Look; className?: string; mood?: "smile" | "innocent" }) {
  const { hair, style, skin, shirt } = look;
  return (
    <svg viewBox="0 0 80 92" className={className} aria-hidden focusable="false">
      {(style === "long" || style === "bob") && (
        <path d={style === "long" ? "M14 40Q12 10 40 10Q68 10 66 40L68 84H12z" : "M15 42Q13 12 40 12Q67 12 65 42L64 58H16z"} fill={hair} />
      )}
      <path d="M8 92Q10 66 40 64Q70 66 72 92z" fill={shirt} stroke="#fff" strokeWidth="2" />
      <rect x="34" y="54" width="12" height="12" rx="5" fill={skin} />
      {style === "bun" && <circle cx="40" cy="8" r="9" fill={hair} />}
      <circle cx="40" cy="38" r="24" fill={skin} stroke="#fff" strokeWidth="2" />
      {style === "short" && <path d="M16 36Q14 12 40 12Q66 12 64 36Q58 24 40 24Q22 24 16 36z" fill={hair} />}
      {style === "curly" && (
        <g fill={hair}>
          {[18, 27, 36, 45, 54, 63].map((x, i) => <circle key={x} cx={x + 1} cy={i % 2 ? 18 : 15} r="9" />)}
          <circle cx="15" cy="28" r="7" /><circle cx="65" cy="28" r="7" />
        </g>
      )}
      {style === "long" && <path d="M16 40Q14 12 40 12Q66 12 64 40Q56 22 40 22Q24 22 16 40z" fill={hair} />}
      {style === "bob" && <path d="M16 38Q14 12 40 12Q66 12 64 38Q54 20 40 24Q26 20 16 38z" fill={hair} />}
      {style === "bun" && <path d="M16 36Q16 14 40 14Q64 14 64 36Q54 22 40 24Q26 22 16 36z" fill={hair} />}
      <circle cx="31" cy="41" r="2.6" fill="#302232" />
      <circle cx="49" cy="41" r="2.6" fill="#302232" />
      <circle cx="32" cy="40" r=".9" fill="#fff" />
      <circle cx="50" cy="40" r=".9" fill="#fff" />
      <circle cx="25" cy="48" r="4" fill="#F7B7CF" opacity=".7" />
      <circle cx="55" cy="48" r="4" fill="#F7B7CF" opacity=".7" />
      <path d={mood === "smile" ? "M34 49q6 6 12 0" : "M35 50q5 3 10 0"} fill="none" stroke="#9b3a46" strokeWidth="2" strokeLinecap="round" />
      {mood === "innocent" && <ellipse cx="40" cy="6" rx="16" ry="4" fill="none" stroke="#D6AF57" strokeWidth="3" />}
    </svg>
  );
}

/* ---------- Steam hearts ---------- */
export function Steam({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute flex justify-center gap-1 ${className}`}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="text-sm text-blush"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -26, opacity: [0, 0.9, 0], x: [0, i % 2 ? 6 : -6, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}

/* ---------- Smiling chai cup. level: 0 (empty) to 1 (full) ---------- */
export function ChaiCup({ level = 1, className = "h-20 w-20", face = true, gold = false }: { level?: number; className?: string; face?: boolean; gold?: boolean }) {
  const id = useId().replace(/:/g, "");
  const top = 44; // rim of chai at full
  const bottom = 92;
  const y = bottom - (bottom - top) * level;
  return (
    <svg viewBox="0 0 120 112" className={className} aria-hidden focusable="false">
      <ellipse cx="58" cy="104" rx="46" ry="7" fill={gold ? "#D6AF57" : "#fff"} stroke="#F7B7CF" strokeWidth="2" />
      <clipPath id={id}>
        <path d="M22 42h72l-6 46Q85 100 58 100T28 88z" />
      </clipPath>
      <path d="M94 54h8q12 0 12 14t-14 16h-8" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <path d="M94 54h8q12 0 12 14t-14 16h-8" fill="none" stroke={gold ? "#D6AF57" : "#F7B7CF"} strokeWidth="3" strokeLinecap="round" />
      <path d="M22 42h72l-6 46Q85 100 58 100T28 88z" fill="#fff" stroke={gold ? "#D6AF57" : "#F7B7CF"} strokeWidth="3" />
      <g clipPath={`url(#${id})`}>
        <motion.rect x="14" width="92" height="70" fill="#C98F5B" initial={false} animate={{ y }} transition={{ type: "spring", stiffness: 90, damping: 16 }} />
      </g>
      <ellipse cx="58" cy="42" rx="36" ry="6" fill="#fff" stroke={gold ? "#D6AF57" : "#F7B7CF"} strokeWidth="3" />
      {face && (
        <g>
          <circle cx="46" cy="70" r="3.4" fill="#302232" />
          <circle cx="70" cy="70" r="3.4" fill="#302232" />
          <circle cx="47" cy="69" r="1.1" fill="#fff" />
          <circle cx="71" cy="69" r="1.1" fill="#fff" />
          <path d="M52 77q6 6 12 0" fill="none" stroke="#302232" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="38" cy="77" r="4" fill="#F7B7CF" opacity=".8" />
          <circle cx="78" cy="77" r="4" fill="#F7B7CF" opacity=".8" />
        </g>
      )}
    </svg>
  );
}

/* ---------- A sneaky sleeve + hand, reaching leftwards ---------- */
export function MysteryHand({ className = "h-16 w-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 70" className={className} aria-hidden focusable="false">
      <rect x="70" y="14" width="76" height="42" rx="14" fill="#3a2d4a" />
      <path d="M74 20q-34-2-48 4q-6 4 0 10l14 2q-8 4-2 10l22 2q-6 6 2 8q22 2 12-2z" fill="#e8b48f" stroke="#fff" strokeWidth="2" />
      <path d="M38 28q-6 2-10 0M40 38q-8 2-12 0" stroke="#c98d6b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ---------- Portrait: the friend's supplied picture if present, else the drawn cartoon ---------- */
/** Square head-and-chest crop of a (roughly 2:3) full-body sticker. */
export function Portrait({ s, className = "h-20 w-20", mood = "smile" }: { s: Suspect; className?: string; mood?: "smile" | "innocent" }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <Friend look={s} className={className} mood={mood} />;
  return (
    <span className={`relative inline-block overflow-hidden rounded-full ${className}`} aria-hidden>
      <span className="absolute inset-x-0 top-0 block aspect-[2/3] w-full origin-top scale-[1.7]">
        <Image src={friendImage(s.id)} alt="" fill sizes="120px" className="object-contain" onError={() => setBroken(true)} />
      </span>
      {mood === "innocent" && <span className="absolute inset-x-[22%] top-0 h-2 rounded-full border-[3px] border-gold" />}
    </span>
  );
}

/* ---------- Nishant: the secret Santa. cupUp = hiding behind the cup ---------- */
/** full = full-body picture (reveal). Otherwise a small head-and-chest crop. */
export function Nishant({ cupUp = true, className = "h-44 w-44", cheeky = false, full = false }: { cupUp?: boolean; className?: string; cheeky?: boolean; full?: boolean }) {
  const look = suspects[0];
  const [broken, setBroken] = useState(false);
  if (!full || broken) {
    return (
      <div className={`relative ${className}`}>
        {full ? <Friend look={look} className="absolute inset-0 h-full w-full" /> : <Portrait s={look} className="absolute inset-0 h-full w-full" />}
        <motion.div
          className="absolute inset-x-[14%] bottom-[-4%] h-[62%]"
          initial={false}
          animate={{ y: cupUp ? "-50%" : "0%", rotate: cupUp ? 0 : 5 }}
          transition={{ type: "spring", stiffness: 60, damping: 13 }}
        >
          <ChaiCup level={cheeky ? 0.3 : 0.8} className="h-full w-full" face={false} />
        </motion.div>
      </div>
    );
  }
  return (
    <div className={`relative aspect-[2/3] ${className}`}>
      <Image src={friendImage(look.id)} alt="" fill sizes="240px" priority className="object-contain drop-shadow-[0_12px_14px_rgba(48,34,50,0.18)]" onError={() => setBroken(true)} />
      <motion.div
        className="absolute left-[22%] w-[56%]"
        initial={false}
        animate={{ top: cupUp ? "4%" : "50%", rotate: cupUp ? 0 : 8, opacity: cupUp ? 1 : 0, scale: cupUp ? 1 : 0.6 }}
        transition={{ type: "spring", stiffness: 60, damping: 13 }}
      >
        <ChaiCup level={0.8} className="h-auto w-full" face={false} />
      </motion.div>
    </div>
  );
}

/* ---------- Christmas tree & fairy lights ---------- */
export function Tree({ className = "h-32 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 130" className={className} aria-hidden focusable="false">
      <rect x="42" y="106" width="16" height="20" rx="3" fill="#8a5a3a" />
      <path d="M50 14L14 62h72z" fill="#5fa386" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 38L10 90h80z" fill="#4c9478" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 62L6 114h88z" fill="#3f8368" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      {[[40, 52, "#F7B7CF"], [62, 78, "#D6AF57"], [32, 96, "#C82E45"], [58, 104, "#F7B7CF"], [48, 30, "#D6AF57"]].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r="4.5" fill={c as string} stroke="#fff" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export function FairyLights() {
  const colors = ["#F7B7CF", "#D6AF57", "#C82E45", "#DDEFE8", "#F6DFA6"];
  return (
    <svg aria-hidden viewBox="0 0 320 40" className="h-9 w-full" focusable="false" preserveAspectRatio="none">
      <path d="M0 6Q80 38 160 8T320 6" fill="none" stroke="#302232" strokeOpacity=".35" strokeWidth="1.5" />
      {Array.from({ length: 11 }, (_, i) => {
        const x = 14 + i * 29;
        const y = 8 + 14 * Math.abs(Math.sin((x / 320) * Math.PI * 2)) * 0.9 + 3;
        return (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="5"
            fill={colors[i % colors.length]}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: (i % 5) * 0.35 }}
          />
        );
      })}
    </svg>
  );
}

/* ---------- Gift buddies: tiny kawaii characters for each gift card ---------- */
function Face({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g>
      <circle cx={cx - 9 * s} cy={cy} r={2.6 * s} fill="#302232" />
      <circle cx={cx + 9 * s} cy={cy} r={2.6 * s} fill="#302232" />
      <circle cx={cx - 8.2 * s} cy={cy - 0.9 * s} r={0.9 * s} fill="#fff" />
      <circle cx={cx + 9.8 * s} cy={cy - 0.9 * s} r={0.9 * s} fill="#fff" />
      <path d={`M${cx - 4 * s} ${cy + 3 * s}q${4 * s} ${5 * s} ${8 * s} 0`} fill="none" stroke="#302232" strokeWidth={2 * s} strokeLinecap="round" />
      <circle cx={cx - 15 * s} cy={cy + 4 * s} r={3.4 * s} fill="#F7B7CF" opacity=".85" />
      <circle cx={cx + 15 * s} cy={cy + 4 * s} r={3.4 * s} fill="#F7B7CF" opacity=".85" />
    </g>
  );
}

/** Amazon card: a smiling little parcel with a heart on its tape. */
export function ParcelBuddy({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <ellipse cx="50" cy="92" rx="30" ry="4.5" fill="#302232" opacity=".12" />
      <path d="M14 38L50 22l36 16v46L50 94 14 84z" fill="#E9C48C" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M14 38l36 16 36-16" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M50 54v40" stroke="#fff" strokeWidth="3" />
      <path d="M30 30l36 16v10l-9-4V42L21 26z" fill="#F7B7CF" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <Face cx={50} cy={72} s={0.9} />
      <path d="M78 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#D6AF57" />
      <path d="M18 14l1.5 3.5L23 19l-3.5 1.5L18 24l-1.5-3.5L13 19l3.5-1.5z" fill="#F7B7CF" />
    </svg>
  );
}

/** Sephora card: a smiling compact mirror with sparkles and a lipstick friend. */
export function GlowBuddy({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <ellipse cx="46" cy="92" rx="30" ry="4.5" fill="#302232" opacity=".12" />
      <circle cx="46" cy="56" r="34" fill="#F7B7CF" stroke="#fff" strokeWidth="3" />
      <circle cx="46" cy="56" r="27" fill="#FFF7FB" stroke="#C82E45" strokeWidth="2" />
      <ellipse cx="34" cy="44" rx="6" ry="9" fill="#fff" opacity=".7" transform="rotate(30 34 44)" />
      <Face cx={46} cy={58} s={1} />
      <rect x="76" y="34" width="14" height="40" rx="5" fill="#C82E45" stroke="#fff" strokeWidth="2.5" />
      <path d="M78 34l5-14q3-3 6 0l1 14z" fill="#F29AAE" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M77 58h12" stroke="#D6AF57" strokeWidth="3" />
      <path d="M18 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#D6AF57" />
      <path d="M86 84l1.5 3.5L91 89l-3.5 1.5L86 94l-1.5-3.5L81 89l3.5-1.5z" fill="#fff" />
    </svg>
  );
}
