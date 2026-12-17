import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Lightbulb } from "lucide-react";

const BASE = 90; // resting cord length (px)
const MAX_PULL = 120;

export default function PullCord({
  threshold = 70,
  wobble = 8,
  glow = 260,
  demo = false,
}) {
  const [lit, setLit] = useState(false);
  const y = useMotionValue(0);
  const cordHeight = useTransform(y, (v) => BASE + v);

  const release = () =>
    animate(y, 0, { type: "spring", stiffness: 260, damping: wobble });

  const handleDragEnd = () => {
    if (y.get() >= threshold) setLit((on) => !on);
    release();
  };

  // a quick automatic pull, for the keyboard and for demo mode
  const autoPull = async () => {
    await animate(y, threshold + 15, { duration: 0.18, ease: "easeOut" });
    setLit((on) => !on);
    release();
  };

  const pullRef = useRef(autoPull);
  useEffect(() => {
    pullRef.current = autoPull;
  });

  useEffect(() => {
    if (!demo) return undefined;
    const id = setInterval(() => pullRef.current(), 2600);
    return () => clearInterval(id);
  }, [demo]);

  return (
    <div
      className={`@container relative h-full w-full overflow-hidden transition-colors duration-500 ${
        lit ? "bg-paper text-ink" : "bg-ink text-paper"
      }`}
    >
      {/* the glow that fills the room */}
      <motion.div
        aria-hidden
        animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0.6 }}
        transition={{ duration: 0.5 }}
        style={{
          width: glow,
          height: glow,
          marginLeft: -glow / 2,
          background: "radial-gradient(circle, var(--color-accent), transparent 65%)",
        }}
        className="pointer-events-none absolute top-[-30px] left-1/2 rounded-full opacity-0"
      />

      <Lightbulb
        size={64}
        strokeWidth={1.5}
        fill={lit ? "currentColor" : "none"}
        className={`absolute top-6 left-1/2 -ml-8 transition-colors duration-500 ${
          lit ? "text-accent" : "text-paper/40"
        }`}
      />

      {/* cord anchored 72px to the right of the bulb */}
      <div className="absolute top-0 left-1/2 w-0" style={{ marginLeft: 72 }}>
        <motion.div
          aria-hidden
          style={{ height: cordHeight }}
          className="absolute top-0 -left-px w-0.5 bg-current opacity-60"
        />
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Pull the cord"
          drag="y"
          dragConstraints={{ top: 0, bottom: MAX_PULL }}
          dragElastic={0.1}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              autoPull();
            }
          }}
          style={{ y, top: BASE }}
          className="absolute -left-3.5 h-7 w-7 cursor-grab rounded-full bg-accent shadow-lg active:cursor-grabbing"
        />
      </div>

      <p className="absolute inset-x-0 bottom-[18%] text-center text-[clamp(1.2rem,6cqw,3rem)] font-bold tracking-tight">
        {lit ? "Let there be light" : "Pull the cord"}
      </p>
    </div>
  );
}
