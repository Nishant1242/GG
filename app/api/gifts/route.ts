import { giftUrl, needsInvite } from "@/lib/server/gifts";
import { isInvited, readSession, writeSession, type GiftId } from "@/lib/server/session";
import { body, json } from "@/lib/server/api";

export const dynamic = "force-dynamic";

type Choice = "amazon" | "sephora" | "both";

/**
 * Returns gift links only to a valid session.
 *  - "both" requires the birthday-month bonus (verified server-side via signed cookie).
 *  - Without the bonus, only the first single gift can be unwrapped.
 * Preview mode (or an unset link) returns { live: false } and no URL.
 */
export async function POST(req: Request) {
  const s = await readSession();
  const { choice } = await body<{ choice: Choice }>(req);
  if (choice !== "amazon" && choice !== "sephora" && choice !== "both") return json({ error: "bad choice" }, 400);

  if (choice === "both" && !s.bonus) return json({ error: "locked" }, 403);
  const ids: GiftId[] = choice === "both" ? ["amazon", "sephora"] : [choice];

  if (!s.bonus) {
    const other = s.picks.find((p) => p !== ids[0]);
    if (other) return json({ error: "locked" }, 403);
    if (!s.picks.includes(ids[0])) await writeSession({ ...s, picks: [...s.picks, ids[0]] });
  }

  return json({
    needsInvite: needsInvite(isInvited(s)),
    gifts: ids.map((id) => {
      const url = giftUrl(id, isInvited(s));
      return { id, live: !!url, url };
    }),
  });
}
