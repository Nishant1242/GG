const COLORS = ["#F7B7CF", "#C82E45", "#D6AF57", "#DDEFE8", "#FFFFFF"];

/** Small confetti burst. Silent, and skipped automatically for reduced-motion users. */
export async function celebrate(size: "small" | "big" = "small") {
  try {
    const { default: confetti } = await import("canvas-confetti");
    confetti({
      particleCount: size === "big" ? 130 : 45,
      spread: size === "big" ? 90 : 60,
      origin: { y: 0.65 },
      colors: COLORS,
      disableForReducedMotion: true,
      zIndex: 60,
    });
  } catch {
    /* decorative only */
  }
}
