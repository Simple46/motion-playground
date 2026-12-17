import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import { Heart, Sparkles, X } from "lucide-react";

const VISIBLE = 4;

const CARDS = [
  {
    id: "a",
    title: "Aurora",
    note: "Soft gradients that drift",
    tone: "bg-accent text-ink",
  },
  {
    id: "b",
    title: "Basalt",
    note: "Heavy, calm and dark",
    tone: "border border-paper/25 bg-ink text-paper",
  },
  { id: "c", title: "Citrus", note: "Loud, bright and fast", tone: "bg-paper text-ink" },
  {
    id: "d",
    title: "Drift",
    note: "Slow motion, long trails",
    tone: "border border-accent/40 bg-accent/25 text-paper",
  },
  {
    id: "e",
    title: "Ember",
    note: "Warm glow, sharp edges",
    tone: "border border-paper/20 bg-paper/10 text-paper",
  },
  {
    id: "f",
    title: "Flux",
    note: "Always changing shape",
    tone: "bg-gradient-to-br from-accent to-paper text-ink",
  },
];

// the card flies off towards the side it was swiped to
const exitVariants = {
  exit: (dir) => ({
    x: dir * 520,
    rotate: dir * 24,
    opacity: 0,
    transition: { duration: 0.3, ease: "easeIn" },
  }),
};

function DeckCard({ card, number, pos, fan, tilt, threshold, onSwipe }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-14, 0, 14]);
  const likeOpacity = useTransform(x, [20, 110], [0, 1]);
  const nopeOpacity = useTransform(x, [-110, -20], [1, 0]);
  const isTop = pos === 0;
  const mid = (VISIBLE - 1) / 2;

  // where this card rests: stacked, or fanned out like a hand
  const place = fan
    ? {
        x: (pos - mid) * 62,
        y: Math.abs(pos - mid) * 10,
        rotate: (pos - mid) * 9,
        scale: 1,
      }
    : {
        x: 0,
        y: pos * 14,
        rotate: pos === 0 ? 0 : (pos % 2 ? 1 : -1) * tilt * pos,
        scale: 1 - pos * 0.06,
      };

  return (
    <motion.div
      variants={exitVariants}
      initial={{ opacity: 0, scale: 0.85, y: VISIBLE * 14 }}
      animate={{ ...place, opacity: 1 }}
      exit="exit"
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{ zIndex: VISIBLE - pos }}
      className="absolute inset-0"
    >
      <motion.div
        drag={isTop && !fan ? "x" : false}
        dragMomentum={false}
        dragElastic={0.9}
        style={{ x, rotate }}
        onDragEnd={(_, info) => {
          const flung =
            Math.abs(info.offset.x) > threshold || Math.abs(info.velocity.x) > 600;
          if (flung) onSwipe(info.offset.x >= 0 ? 1 : -1);
          else animate(x, 0, { type: "spring", stiffness: 300, damping: 24 });
        }}
        className={`relative flex h-full w-full cursor-grab flex-col justify-between rounded-3xl p-5 shadow-2xl select-none active:cursor-grabbing ${card.tone}`}
      >
        <div className="flex items-center justify-between">
          <Sparkles size={20} />
          <span className="font-mono text-sm opacity-60">0{number}</span>
        </div>

        <div>
          <h3 className="text-[clamp(1.2rem,7cqw,2.2rem)] leading-none font-bold tracking-tight">
            {card.title}
          </h3>
          <p className="mt-2 text-sm opacity-70">{card.note}</p>
        </div>

        <motion.span
          aria-hidden
          style={{ opacity: likeOpacity }}
          className="absolute top-5 left-5 -rotate-12 rounded-lg border-2 border-current px-2 py-0.5 font-mono text-sm font-bold"
        >
          LIKE
        </motion.span>
        <motion.span
          aria-hidden
          style={{ opacity: nopeOpacity }}
          className="absolute top-5 right-5 rotate-12 rounded-lg border-2 border-current px-2 py-0.5 font-mono text-sm font-bold"
        >
          NOPE
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

export default function CardDeck({
  threshold = 100,
  tilt = 4,
  fan = false,
  demo = false,
}) {
  const [queue, setQueue] = useState(() => CARDS.map((card) => ({ key: card.id, card })));
  const direction = useRef(1);
  const rounds = useRef(0);

  // the swiped card goes to the back of the queue as a brand new instance
  const swipe = useCallback((dir) => {
    direction.current = dir;
    rounds.current += 1;
    const round = rounds.current;

    setQueue((q) => [
      ...q.slice(1),
      { key: `${q[0].card.id}-${round}`, card: q[0].card },
    ]);
  }, []);

  useEffect(() => {
    if (!demo) return undefined;
    const id = setInterval(() => swipe(Math.random() > 0.5 ? 1 : -1), 1600);
    return () => clearInterval(id);
  }, [demo, swipe]);

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") swipe(-1);
        if (e.key === "ArrowRight") swipe(1);
      }}
      className="@container flex h-full w-full flex-col items-center justify-center gap-5 p-4 outline-none"
    >
      <div className="relative aspect-[3/4] h-[72%] max-h-[26rem]">
        <AnimatePresence custom={direction.current}>
          {queue.slice(0, VISIBLE).map((item, pos) => (
            <DeckCard
              key={item.key}
              card={item.card}
              number={CARDS.findIndex((c) => c.id === item.card.id) + 1}
              pos={pos}
              fan={fan}
              tilt={tilt}
              threshold={threshold}
              onSwipe={swipe}
            />
          ))}
        </AnimatePresence>
      </div>

      {!demo && (
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => swipe(-1)}
            aria-label="Nope"
            className="grid h-12 w-12 place-items-center rounded-full border border-paper/20 transition-colors hover:border-accent hover:text-accent"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            onClick={() => swipe(1)}
            aria-label="Like"
            className="grid h-12 w-12 place-items-center rounded-full bg-accent text-ink"
          >
            <Heart size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
