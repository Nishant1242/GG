import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Access modes
 *  - preview:       no INVITE_TOKEN configured. Story works, gift links are NEVER served.
 *  - private:       INVITE_TOKEN + SESSION_SECRET configured. Needs a signed session cookie.
 *  - misconfigured: INVITE_TOKEN set but SESSION_SECRET missing/short. Nobody gets in.
 */
export type AccessMode = "preview" | "private" | "misconfigured";

export type GiftId = "amazon" | "sephora";

export interface Session {
  auth: boolean;
  bonus: boolean; // birthday month confirmed (unlocks "both")
  revealed: boolean; // Santa revealed
  picks: GiftId[]; // single gifts chosen without the bonus
  exp: number;
}

const COOKIE = "gs_session";
const MAX_AGE = 60 * 60 * 24 * 60; // 60 days

export function accessMode(): AccessMode {
  if (!process.env.INVITE_TOKEN) return "preview";
  return (process.env.SESSION_SECRET ?? "").length >= 16 ? "private" : "misconfigured";
}

function secret() {
  // In preview mode no sensitive data is ever signed, so a fixed value is harmless.
  return process.env.SESSION_SECRET || "preview-mode-only-no-secrets-here";
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function tokenMatches(candidate: string) {
  const expected = process.env.INVITE_TOKEN ?? "";
  if (!expected || !candidate) return false;
  // Compare digests so length differences leak nothing.
  const h = (s: string) => createHmac("sha256", "invite-compare").update(s).digest();
  return timingSafeEqual(h(candidate), h(expected));
}

function encode(s: Session) {
  const body = Buffer.from(JSON.stringify(s)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function decode(value: string | undefined): Session | null {
  if (!value) return null;
  const [body, sig] = value.split(".");
  if (!body || !sig || !safeEqual(sig, sign(body))) return null;
  try {
    const s = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Session;
    if (typeof s.exp !== "number" || s.exp < Date.now() / 1000) return null;
    return {
      auth: s.auth === true,
      bonus: s.bonus === true,
      revealed: s.revealed === true,
      picks: Array.isArray(s.picks) ? s.picks.filter((p): p is GiftId => p === "amazon" || p === "sephora") : [],
      exp: s.exp,
    };
  } catch {
    return null;
  }
}

const blank = (auth: boolean): Session => ({
  auth,
  bonus: false,
  revealed: false,
  picks: [],
  exp: Math.floor(Date.now() / 1000) + MAX_AGE,
});

/** Returns the verified session, or null when the caller is not allowed in. */
export async function readSession(): Promise<Session | null> {
  const mode = accessMode();
  if (mode === "misconfigured") return null;
  const existing = decode((await cookies()).get(COOKIE)?.value);
  if (mode === "preview") return existing ?? blank(true);
  return existing?.auth ? existing : null;
}

export async function writeSession(s: Session) {
  (await cookies()).set(COOKIE, encode(s), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function startSession() {
  await writeSession(blank(true));
}
