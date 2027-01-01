import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SoundToggle from "../lab/SoundToggle";
import MessageCard from "./MessageCard";
import { OCCASIONS, themeColor } from "./occasions";

/*
  mode "view"    : the person who received the card
  mode "preview" : inside the card maker
  mode "demo"    : the small auto-playing, silent preview in the Lab grid
*/
export default function CardPlayer({ card, mode = "view", cta = true }) {
  const def = OCCASIONS[card.occasion] ?? OCCASIONS.thanks;
  const accent = themeColor(card.theme, def.theme);
  const demo = mode === "demo";
  const Scene = def.Scene;
  const Icon = def.icon;

  const [phase, setPhase] = useState("sealed"); // sealed, then ritual, then open
  const [run, setRun] = useState(0);

  const done = useCallback(() => setPhase("open"), []);
  const replay = () => {
    setRun((r) => r + 1);
    setPhase("ritual");
  };

  // demo mode plays by itself, over and over
  useEffect(() => {
    if (!demo) return undefined;

    let timer;
    if (phase === "sealed") timer = setTimeout(() => setPhase("ritual"), 900);
    if (phase === "open")
      timer = setTimeout(() => {
        setRun((r) => r + 1);
        setPhase("sealed");
      }, 3200);

    return () => clearTimeout(timer);
  }, [demo, phase]);

  return (
    <div
      className="@container relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, ${accent} 18%, #0b0d14), #07080d 72%)`,
      }}
    >
      {phase !== "sealed" && (
        <Scene
          key={run}
          card={card}
          accent={accent}
          phase={phase}
          quiet={demo}
          interactive={!demo}
          greeting={def.greet(card.to?.trim())}
          onDone={done}
        />
      )}

      <AnimatePresence>
        {phase === "sealed" && (
          <motion.button
            key="cover"
            type="button"
            onClick={demo ? undefined : () => setPhase("ritual")}
            aria-label="Open the card"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              rotateX: 100,
              opacity: 0,
              y: -30,
              transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] },
            }}
            whileHover={demo ? undefined : { y: -4 }}
            whileTap={demo ? undefined : { scale: 0.98 }}
            style={{
              transformOrigin: "top center",
              transformPerspective: 900,
              background: `linear-gradient(160deg, ${accent}, color-mix(in srgb, ${accent} 55%, #000))`,
            }}
            className="absolute inset-0 m-auto flex h-[min(76%,30rem)] w-[min(78cqw,21rem)] flex-col justify-between rounded-3xl p-6 text-left text-[#111] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
          >
            <span className="pointer-events-none absolute inset-3 rounded-2xl border border-black/20" />
            <span className="relative flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-black/25">
                <Icon size={22} />
              </span>
              <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase">
                {def.title}
              </span>
            </span>

            <span className="relative">
              <span className="block font-mono text-[0.7rem] tracking-[0.3em] uppercase opacity-70">
                A card for
              </span>
              <span className="mt-1 block text-[clamp(2rem,11cqw,3.2rem)] leading-none font-bold tracking-tighter break-words">
                {card.to?.trim() || "you"}
              </span>
            </span>

            <span className="relative flex items-center gap-2 font-mono text-xs tracking-[0.3em] uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#111]" />
              Tap to open
            </span>
          </motion.button>
        )}

        {phase === "open" && (
          <MessageCard
            key="message"
            card={card}
            def={def}
            accent={accent}
            cta={cta}
            demo={demo}
            onReplay={replay}
          />
        )}
      </AnimatePresence>

      {!demo && <SoundToggle />}
    </div>
  );
}
