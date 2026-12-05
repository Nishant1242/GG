import { readSession, writeSession } from "@/lib/server/session";
import { json, unauthorized } from "@/lib/server/api";

export const dynamic = "force-dynamic";

/** "Start over": clears story flags (reveal, December bonus, gift picks) but keeps the session itself. */
export async function POST() {
  const s = await readSession();
  if (!s) return unauthorized();
  await writeSession({ ...s, bonus: false, revealed: false, picks: [] });
  return json({ ok: true });
}
