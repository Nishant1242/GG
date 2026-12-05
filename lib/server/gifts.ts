import "server-only";
import { accessMode, type GiftId } from "./session";

function link(id: GiftId): string | null {
  const raw = (id === "amazon" ? process.env.AMAZON_GIFT_URL : process.env.SEPHORA_GIFT_URL)?.trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Links are only ever served to an invited session in private mode. */
export function giftUrl(id: GiftId, invited: boolean): string | null {
  return invited && accessMode() === "private" ? link(id) : null;
}

/** True when real links exist but this visitor didn't arrive through the private link. */
export function needsInvite(invited: boolean): boolean {
  return accessMode() === "private" && !invited && !!(link("amazon") || link("sephora"));
}

