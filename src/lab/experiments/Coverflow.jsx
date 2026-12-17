import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Camera, Cloud, Flower2, Mountain, Music, Sun, Waves } from "lucide-react";

const ITEMS = [
  {
    icon: Mountain,
    title: "Summit",
    tone: "bg-gradient-to-br from-accent to-accent/30 text-ink",
  },
  { icon: Waves, title: "Tide", tone: "border border-paper/30 bg-ink text-paper" },
  { icon: Sun, title: "Noon", tone: "bg-paper text-ink" },
  {
    icon: Cloud,
    title: "Drift",
    tone: "border border-accent/40 bg-accent/20 text-paper",
  },
  {
    icon: Flower2,
    title: "Bloom",
    tone: "bg-gradient-to-br from-accent to-paper text-ink",
  },
  { icon: Music, title: "Echo", tone: "border border-paper/20 bg-paper/10 text-paper" },
  { icon: Camera, title: "Frame", tone: "bg-accent text-ink" },
];

export default function Coverflow({
  angle = 55,
  depth = 160,
  spacing = 0.55,
  reflect = true,
  demo = false,
}) {
  const [index, setIndex] = useState(3);
  const last = ITEMS.length - 1;

  const go = (next) =>
    setIndex((i) =>
      Math.max(0, Math.min(last, typeof next === "function" ? next(i) : next))
    );

  useEffect(() => {
    if (!demo) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % ITEMS.length), 1600);
    return () => clearInterval(id);
  }, [demo]);

  return (
    <motion.div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go((i) => i - 1);
        if (e.key === "ArrowRight") go((i) => i + 1);
      }}
      onPanEnd={(_, info) => {
        if (info.offset.x < -50) go((i) => i + 1);
        else if (info.offset.x > 50) go((i) => i - 1);
      }}
      style={{ perspective: 1100, touchAction: "pan-y" }}
      className="@container relative grid h-full w-full place-items-center overflow-hidden outline-none"
    >
      {ITEMS.map((item, i) => {
        const offset = i - index;
        const side = Math.sign(offset);
        const Icon = item.icon;

        return (
          <motion.button
            key={item.title}
            type="button"
            onClick={() => go(i)}
            aria-label={item.title}
            aria-current={offset === 0}
            animate={{
              x: `${offset * spacing * 100}%`,
              z: -Math.min(Math.abs(offset), 2) * depth,
              rotateY: -side * Math.min(Math.abs(offset), 1) * angle,
              scale: offset === 0 ? 1 : 0.92,
            }}
            transition={{ type: "spring", stiffness: 180, damping: 24 }}
            style={{
              zIndex: ITEMS.length - Math.abs(offset),
              WebkitBoxReflect: reflect
                ? "below 6px linear-gradient(transparent 62%, rgba(255,255,255,0.28))"
                : undefined,
            }}
            className={`col-start-1 row-start-1 flex aspect-[3/4] w-[30cqw] flex-col justify-between rounded-3xl p-4 text-left shadow-2xl ${item.tone}`}
          >
            <Icon className="h-[22%] w-[22%]" />
            <div>
              <p className="font-mono text-xs opacity-60">0{i + 1}</p>
              <p className="text-[clamp(1rem,5cqw,1.8rem)] leading-none font-bold tracking-tight">
                {item.title}
              </p>
            </div>
          </motion.button>
        );
      })}

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Swipe, click or use the arrow keys
        </p>
      )}
    </motion.div>
  );
}
