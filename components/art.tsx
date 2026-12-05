"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useAnimate } from "motion/react";
import { character } from "@/config/story";

/* ---------- Snow (deterministic so SSR and client match) ---------- */
export function Snow() {
  const flakes = Array.from({ length: 22 }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    size: 4 + ((i * 7) % 5),
    dur: 9 + ((i * 5) % 8),
    delay: -((i * 3) % 14),
    drift: ((i % 2 ? 1 : -1) * (14 + ((i * 9) % 30))),
  }));
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Pip the penguin (original SVG) ---------- */
export function Pip({ className = "h-24 w-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 124" className={className} aria-hidden focusable="false">
      <ellipse cx="50" cy="118" rx="26" ry="4" fill="#302232" opacity=".12" />
      <path d="M50 8c-20 0-33 18-33 44 0 30 12 56 33 56s33-26 33-56C83 26 70 8 50 8z" fill="#3a2d4a" />
      <path d="M50 38c-14 0-22 14-22 34 0 22 9 34 22 34s22-12 22-34c0-20-8-34-22-34z" fill="#fff" />
      <ellipse cx="38" cy="36" rx="5" ry="6" fill="#fff" />
      <ellipse cx="62" cy="36" rx="5" ry="6" fill="#fff" />
      <circle cx="39" cy="37" r="2.6" fill="#302232" />
      <circle cx="61" cy="37" r="2.6" fill="#302232" />
      <circle cx="40" cy="36" r=".9" fill="#fff" />
      <circle cx="62" cy="36" r=".9" fill="#fff" />
      <path d="M43 45q7-3 14 0q-7 9-14 0z" fill="#F29A3B" />
      <circle cx="30" cy="46" r="4" fill="#F7B7CF" opacity=".8" />
      <circle cx="70" cy="46" r="4" fill="#F7B7CF" opacity=".8" />
      <path d="M26 56q24 12 48 0l2 9q-26 14-52 0z" fill="#C82E45" />
      <path d="M62 64l8 22q4 2 7-1l-5-23z" fill="#C82E45" />
      <path d="M66 82l4 6M70 80l4 6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <path d="M17 58q-10 16-6 30q8-4 12-20z" fill="#3a2d4a" />
      <path d="M83 58q10 16 6 30q-8-4-12-20z" fill="#3a2d4a" />
      <ellipse cx="38" cy="112" rx="11" ry="5" fill="#F29A3B" />
      <ellipse cx="62" cy="112" rx="11" ry="5" fill="#F29A3B" />
    </svg>
  );
}

/* ---------- Alvina: real artwork if present, SVG stand-in otherwise ---------- */
function AlvinaPlaceholder() {
  return (
    <svg viewBox="0 0 200 320" className="h-full w-full" role="img" aria-label="Placeholder cartoon of Alvina">
      <ellipse cx="100" cy="310" rx="46" ry="6" fill="#302232" opacity=".12" />
      {/* hair back */}
      <path d="M52 70c0-34 22-52 48-52s48 18 48 52v100c0 10-12 14-20 8l-6-60H78l-6 60c-8 6-20 2-20-8z" fill="#6b4226" />
      {/* legs / jeans */}
      <path d="M68 196h64l6 100h-28l-10-70-10 70H62z" fill="#9CC4E8" />
      <path d="M100 206v20" stroke="#7aa7d0" strokeWidth="2" />
      <rect x="60" y="292" width="34" height="12" rx="6" fill="#302232" />
      <rect x="106" y="292" width="34" height="12" rx="6" fill="#302232" />
      {/* cardigan */}
      <path d="M62 108c0-10 16-16 38-16s38 6 38 16l8 96H54z" fill="#F6EBD3" />
      <path d="M100 100v104" stroke="#302232" strokeWidth="3" />
      <path d="M54 204h92" stroke="#302232" strokeWidth="5" />
      <path d="M62 108l-14 88h12M138 108l14 88h-12" fill="none" stroke="#302232" strokeWidth="3" />
      {/* arms */}
      <path d="M62 112c-12 20-14 50-12 82h14l4-70zM138 112c12 20 14 50 12 82h-14l-4-70z" fill="#F6EBD3" stroke="#302232" strokeWidth="2" />
      <circle cx="56" cy="198" r="8" fill="#f3cfb5" />
      <circle cx="144" cy="198" r="8" fill="#f3cfb5" />
      {/* bag */}
      <path d="M70 100l62 102" stroke="#302232" strokeWidth="5" />
      <rect x="118" y="188" width="44" height="34" rx="8" fill="#302232" />
      {/* head */}
      <rect x="90" y="86" width="20" height="14" fill="#f3cfb5" />
      <ellipse cx="100" cy="64" rx="34" ry="38" fill="#f6d8c2" />
      <path d="M66 62c0-24 14-36 34-36s34 12 34 36c-8-14-18-20-34-20s-26 6-34 20z" fill="#6b4226" />
      {/* glasses */}
      <circle cx="86" cy="68" r="11" fill="#fff" fillOpacity=".5" stroke="#1d1520" strokeWidth="3.5" />
      <circle cx="114" cy="68" r="11" fill="#fff" fillOpacity=".5" stroke="#1d1520" strokeWidth="3.5" />
      <path d="M97 68h6" stroke="#1d1520" strokeWidth="3.5" />
      <circle cx="86" cy="69" r="3" fill="#302232" />
      <circle cx="114" cy="69" r="3" fill="#302232" />
      <path d="M90 86q10 8 20 0" fill="none" stroke="#C82E45" strokeWidth="3" strokeLinecap="round" />
      <circle cx="74" cy="82" r="5" fill="#F7B7CF" opacity=".7" />
      <circle cx="126" cy="82" r="5" fill="#F7B7CF" opacity=".7" />
    </svg>
  );
}

export function Alvina({ className = "", tapLabel = "Alvina. Tap to say hi." }: { className?: string; tapLabel?: string }) {
  const [broken, setBroken] = useState(false);
  const [scope, animate] = useAnimate();
  const ratio = character.width / character.height;

  const react = () => {
    animate(scope.current, { rotate: [0, -7, 7, -3, 0], scale: [1, 1.07, 0.98, 1.03, 1], y: [0, -14, 0] }, { duration: 0.6 });
  };

  return (
    <button
      type="button"
      onClick={react}
      aria-label={tapLabel}
      className={`relative block cursor-pointer rounded-3xl bg-transparent p-0 ${className}`}
      style={{ aspectRatio: String(ratio) }}
    >
      <div ref={scope} className="h-full w-full">
        <motion.div
          className="relative h-full w-full"
          animate={{ y: [0, -7, 0], rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {broken ? (
            <AlvinaPlaceholder />
          ) : (
            <Image
              src={character.src}
              alt=""
              fill
              priority
              sizes="(max-width: 480px) 60vw, 280px"
              className="object-contain drop-shadow-[0_12px_14px_rgba(48,34,50,0.18)]"
              onError={() => setBroken(true)}
            />
          )}
        </motion.div>
      </div>
    </button>
  );
}

/* ---------- Shared decorative bits ---------- */
export function StarShape({ className = "", fill = "#D6AF57" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <path
        d="M50 6l12.5 28.4 30.9 2.9-23.4 20.4 7 30.3L50 72.4 23 88l7-30.3L6.6 37.3l30.9-2.9z"
        fill={fill}
        stroke="#fff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeartShape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <path d="M50 88C20 66 8 48 8 32 8 19 18 11 29 11c9 0 17 5 21 13 4-8 12-13 21-13 11 0 21 8 21 21 0 16-12 34-42 56z" fill="#C82E45" stroke="#fff" strokeWidth="3" />
      <path d="M24 28c2-6 7-8 11-6" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
    </svg>
  );
}

export function CrownShape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <path d="M12 76L8 30l22 20 20-32 20 32 22-20-4 46z" fill="#D6AF57" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <rect x="12" y="76" width="76" height="12" rx="5" fill="#C9A044" stroke="#fff" strokeWidth="3" />
      <circle cx="50" cy="56" r="5" fill="#C82E45" />
      <circle cx="28" cy="62" r="3.5" fill="#F7B7CF" />
      <circle cx="72" cy="62" r="3.5" fill="#F7B7CF" />
    </svg>
  );
}

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden focusable="false">
      <rect x="40" y="6" width="20" height="14" rx="4" fill="#D6AF57" />
      <path d="M50 20v-14" stroke="#D6AF57" strokeWidth="3" />
      <circle cx="50" cy="70" r="40" fill="#C82E45" stroke="#fff" strokeWidth="3" />
      <path d="M14 62q36 18 72 0M16 82q34 16 68 0" stroke="#F7B7CF" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="36" cy="50" rx="8" ry="12" fill="#fff" opacity=".35" transform="rotate(30 36 50)" />
    </svg>
  );
}

export function Candle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 120" className={className} aria-hidden focusable="false">
      <motion.path
        d="M30 6c10 14 12 22 0 30C18 28 20 20 30 6z"
        fill="#F9B233"
        stroke="#fff"
        strokeWidth="2"
        animate={{ scale: [1, 1.12, 0.96, 1], rotate: [-3, 3, -2, 0] }}
        style={{ transformOrigin: "30px 36px" }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      <path d="M30 34v10" stroke="#302232" strokeWidth="3" strokeLinecap="round" />
      <rect x="18" y="44" width="24" height="64" rx="6" fill="#F7B7CF" stroke="#fff" strokeWidth="3" />
      <path d="M18 62l24-8M18 82l24-8M18 100l24-8" stroke="#fff" strokeWidth="4" opacity=".7" />
    </svg>
  );
}

/** Small avatar: coloured disc with initial and a tiny festive cap. */
export function Avatar({ name, tint }: { name: string; tint: string }) {
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden focusable="false">
      <circle cx="40" cy="44" r="30" fill={tint} stroke="#fff" strokeWidth="3" />
      <path d="M16 30q24-34 48 0z" fill="#C82E45" />
      <rect x="14" y="28" width="52" height="8" rx="4" fill="#fff" />
      <circle cx="40" cy="8" r="5" fill="#fff" />
      <text x="40" y="60" textAnchor="middle" fontSize="26" fontWeight="800" fill="#302232" fontFamily="inherit">
        {name[0]}
      </text>
    </svg>
  );
}
