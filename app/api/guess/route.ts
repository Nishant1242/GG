import { reveal, SANTA_ID } from "@/config/reveal.server";
import { MAX_GUESSES, suspects } from "@/config/story";
import { readSession, writeSession } from "@/lib/server/session";
import { body, json, unauthorized } from "@/lib/server/api";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const s = await readSession();
  if (!s) return unauthorized();
  const { guess, attempt } = await body<{ guess: string; attempt: number }>(req);
  if (typeof guess !== "string" || !suspects.some((x) => x.id === guess)) return json({ error: "bad guess" }, 400);

  const correct = guess === SANTA_ID;
  const outOfGuesses = !correct && typeof attempt === "number" && attempt >= MAX_GUESSES;
  if (correct || outOfGuesses) {
    if (!s.revealed) await writeSession({ ...s, revealed: true });
    return json({ correct, reveal });
  }
  return json({ correct: false });
}
