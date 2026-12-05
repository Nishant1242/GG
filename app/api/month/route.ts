import { BIRTHDAY_MONTH } from "@/config/reveal.server";
import { readSession, writeSession } from "@/lib/server/session";
import { body, json, unauthorized } from "@/lib/server/api";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const s = await readSession();
  if (!s) return unauthorized();
  const { month } = await body<{ month: number }>(req);
  if (!Number.isInteger(month) || month! < 1 || month! > 12) return json({ error: "bad month" }, 400);
  const correct = month === BIRTHDAY_MONTH;
  if (correct && !s.bonus) await writeSession({ ...s, bonus: true });
  return json({ correct });
}
