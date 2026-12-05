import { reveal } from "@/config/reveal.server";
import { accessMode, isInvited, readSession } from "@/lib/server/session";
import { json } from "@/lib/server/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const s = await readSession();
  return json({
    mode: accessMode(),
    bonus: s.bonus,
    reveal: s.revealed ? reveal : null,
    invited: isInvited(s),
  });
}
