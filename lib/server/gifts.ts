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

/** Links are only ever served in private mode; preview mode always returns null. */
export function giftUrl(id: GiftId): string | null {
  return accessMode() === "private" ? link(id) : null;
}

/** Non-sensitive: whether each card is live (never includes the URL). */
export function giftStatus() {
  const live = accessMode() === "private";
  return { amazon: live && !!link("amazon"), sephora: live && !!link("sephora") };
}
