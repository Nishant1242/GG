import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * The story itself is public. Access modes only decide whether real gift links can be served:
 *  - preview:       no INVITE_TOKEN configured. Gift links are NEVER served.
 *  - private:       INVITE_TOKEN + SESSION_SECRET configured. Links go only to sessions that
 *                   came in through /open/<token> (the QR code).
 *  - misconfigured: INVITE_TOKEN set but SESSION_SECRET missing/short. Gift links are NEVER served.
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

/**
 * The story is public: everyone gets a session. `auth` means "arrived through the private
 * invitation link", and only such sessions can ever receive real gift links.
 */
export async function readSession(): Promise<Session> {
  return decode((await cookies()).get(COOKIE)?.value) ?? blank(false);
}

export const isInvited = (s: Session) => accessMode() === "private" && s.auth;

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
