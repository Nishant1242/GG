import { copy } from "@/config/story";
import { Snow } from "./art";
import { ChaiCup } from "./chai";

export function Locked() {
  return (
    <main className="relative mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
      <Snow />
      <div className="relative z-10 flex flex-col items-center gap-4">
        <ChaiCup className="h-28 w-28" />
        <h1 className="text-3xl font-extrabold text-cranberry">{copy.locked.heading}</h1>
        <p>{copy.locked.text}</p>
      </div>
    </main>
  );
}
