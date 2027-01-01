import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const CARDS = [
  { title: "Eid Mubarak", line: "May your day be filled with peace, joy and blessings." },
  {
    title: "Happy New Year",
    line: "Wishing you health, success and happiness all year long.",
  },
  {
    title: "Happy Birthday",
    line: "May this new year of your life bring you everything you hope for.",
  },
];

export default function GreetingCard({
  occasion = 1,
  openAngle = 160,
  duration = 1.1,
  tilt = 8,
  demo = false,
}) {
  const [open, setOpen] = useState(false);
  const card = CARDS[Math.min(CARDS.length, Math.max(1, occasion)) - 1];

  // the card leans towards your pointer, with a soft spring
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [tilt, -tilt]), {
    stiffness: 120,
    damping: 16,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-tilt, tilt]), {
    stiffness: 120,
    damping: 16,
  });

  useEffect(() => {
    if (!demo) return undefined;
    const first = setTimeout(() => setOpen(true), 600);
    const id = setInterval(() => setOpen((o) => !o), 3200);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [demo]);

  const move = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const toggle = () => {
    if (!demo) setOpen((o) => !o);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={open}
      aria-label={open ? "Close the card" : "Open the card"}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        toggle();
      }}
      onPointerMove={demo ? undefined : move}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      style={{ perspective: "1200px" }}
      className="@container grid h-full w-full cursor-pointer place-items-center overflow-hidden outline-none"
    >
      <motion.div
        animate={{ x: open ? "50%" : "0%" }} // the pair of pages stays centred when it opens
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4] w-[36cqw] max-w-[15rem]"
      >
        {/* the right page, which you read when the card is open */}
        <div className="absolute inset-0 grid place-items-center rounded-r-xl border border-paper/15 bg-paper/[0.06] p-5 text-center">
          <div>
            <motion.p
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: 0.5, delay: open ? duration * 0.7 : 0 }}
              className="mb-3 font-mono text-[clamp(0.5rem,1.8cqw,0.7rem)] tracking-[0.35em] text-accent uppercase"
            >
              For you
            </motion.p>
            <motion.p
              animate={{ opacity: open ? 1 : 0, y: open ? 0 : 10 }}
              transition={{ duration: 0.6, delay: open ? duration * 0.85 : 0 }}
              className="text-[clamp(0.8rem,3cqw,1.1rem)] leading-snug text-paper/80"
            >
              {card.line}
            </motion.p>
          </div>
        </div>

        {/* the cover, hinged on the left edge */}
        <motion.div
          animate={{ rotateY: open ? -openAngle : 0 }}
          transition={{ duration, ease: [0.65, 0, 0.35, 1] }}
          style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 flex flex-col justify-between rounded-r-xl bg-accent p-4 text-ink [backface-visibility:hidden]">
            <div className="absolute inset-2 rounded-lg border border-ink/30" />
            <span className="relative font-mono text-[clamp(0.5rem,1.8cqw,0.7rem)] tracking-[0.35em] uppercase">
              Open me
            </span>
            <span className="relative text-[clamp(1.4rem,6cqw,2.4rem)] leading-none font-bold tracking-tighter">
              {card.title}
            </span>
          </div>

          <div className="absolute inset-0 grid [transform:rotateY(180deg)] place-items-center rounded-l-xl border border-paper/15 bg-paper/[0.04] [backface-visibility:hidden]">
            <div className="flex flex-col items-center gap-3">
              <span className="h-px w-10 bg-accent" />
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="h-px w-10 bg-accent" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          {open ? "Tap to close" : "Tap to open"}
        </p>
      )}
    </div>
  );
}
