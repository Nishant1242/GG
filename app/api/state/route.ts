import { reveal } from "@/config/reveal.server";
import { accessMode, readSession } from "@/lib/server/session";
import { json, unauthorized } from "@/lib/server/api";
import { giftStatus } from "@/lib/server/gifts";

export const dynamic = "force-dynamic";

export async function GET() {
  const s = await readSession();
  if (!s) return unauthorized();
  return json({
    mode: accessMode(),
    bonus: s.bonus,
    reveal: s.revealed ? reveal : null,
    gifts: giftStatus(),
  });
}
