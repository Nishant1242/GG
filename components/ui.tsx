"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Pip } from "./art";

export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }) {
  const base =
    "min-h-12 rounded-full px-7 py-3 text-base font-extrabold transition active:scale-[.97] disabled:cursor-not-allowed disabled:opacity-50";
  const look =
    variant === "primary"
      ? "bg-cranberry text-white shadow-soft hover:brightness-110"
      : "bg-white/80 text-plum ring-2 ring-blush hover:bg-white";
  return (
    <button type="button" className={`${base} ${look} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/** Scene heading that receives focus when a scene appears (screen-reader friendly). */
export function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, []);
  return (
    <h1 ref={ref} tabIndex={-1} className={`text-balance text-[1.7rem] leading-tight font-extrabold text-cranberry outline-none sm:text-3xl ${className}`}>
      {children}
    </h1>
  );
}

/** Speech bubble. A polite live region so screen readers hear new lines. */
export function Bubble({ children, className = "", tone = "white" }: { children?: React.ReactNode; className?: string; tone?: "white" | "gold" }) {
  return (
    <div
      aria-live="polite"
      className={`min-h-12 rounded-2xl px-4 py-2.5 text-center text-base font-bold shadow-soft ring-1 ${tone === "gold" ? "bg-[#fff6dc] ring-gold/60" : "bg-white ring-blush/60"} ${className}`}
    >
      {children}
    </div>
  );
}

/** Pip with a speech bubble. The bubble is a polite live region. */
export function PipSays({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <Pip className="h-20 w-16 shrink-0" />
      <div
        aria-live="polite"
        className="relative mb-4 min-h-12 flex-1 rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-left text-base font-semibold shadow-soft ring-1 ring-blush/60"
      >
        {children}
      </div>
    </div>
  );
}

export function Scene({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <motion.section
      key={id}
      aria-labelledby={undefined}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="flex w-full flex-col items-center gap-5 text-center"
    >
      {children}
    </motion.section>
  );
}

export function Sparkles({ burst }: { burst: number }) {
  if (!burst) return null;
  return (
    <div aria-hidden key={burst} className="pointer-events-none absolute inset-0 z-20">
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="absolute top-1/2 left-1/2 text-xl"
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
            animate={{ x: Math.cos(a) * 70, y: Math.sin(a) * 70, opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {i % 2 ? "✦" : "♥"}
          </motion.span>
        );
      })}
    </div>
  );
}
