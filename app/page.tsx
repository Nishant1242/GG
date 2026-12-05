import { Story } from "@/components/Story";

export const dynamic = "force-dynamic";

// The story is public. Only real gift links require the private invitation link.
export default function Home() {
  return <Story />;
}
