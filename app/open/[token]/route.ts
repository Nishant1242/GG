import { NextResponse } from "next/server";
import { accessMode, startSession, tokenMatches } from "@/lib/server/session";

export const dynamic = "force-dynamic";

/** The private invitation link / QR target: /open/<INVITE_TOKEN>. Sets a signed HttpOnly session. */
export async function GET(req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const target = new URL("/", req.url);
  if (accessMode() === "private" && tokenMatches(token)) await startSession();
  const res = NextResponse.redirect(target, 303);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
