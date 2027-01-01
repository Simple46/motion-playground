import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";
import CardPlayer from "../cards/CardPlayer";
import { decodeCard } from "../cards/codec";

export default function CardView() {
  const { hash } = useLocation();
  const card = useMemo(() => decodeCard(hash.slice(1)), [hash]);

  if (!card) {
    return (
      <main className="grid min-h-[70vh] place-items-center px-6 pt-32 pb-24 text-center">
        <div className="max-w-md">
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            This card link looks broken
          </h1>
          <p className="mt-4 text-paper/60">
            Part of the link may have been cut off when it was sent. Ask your friend to
            send it again, or make a card of your own.
          </p>
          <Link
            to="/cards"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink"
          >
            <Sparkles size={16} /> Make a card
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-4 pt-24 pb-10 md:px-16">
      <div className="mx-auto h-[calc(100svh-8rem)] min-h-[32rem] max-w-2xl overflow-hidden rounded-3xl border border-paper/10">
        <CardPlayer key={hash} card={card} mode="view" />
      </div>
      <p className="label mt-4 text-center">Made with Motion Playground</p>
    </main>
  );
}
