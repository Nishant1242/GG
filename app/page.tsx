import { readSession } from "@/lib/server/session";
import { Story } from "@/components/Story";
import { Locked } from "@/components/Locked";

export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await readSession();
  return session ? <Story /> : <Locked />;
}
