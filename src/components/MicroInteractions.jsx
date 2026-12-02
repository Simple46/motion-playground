import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { Heart, Moon, Sun, ArrowUpRight, Sparkles } from "lucide-react";
import SectionHeader from "./SectionHeader";

/* ---------- Magnetic button ---------- */
function MagneticButton() {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.2 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.4);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="p-10 -m-10 inline-block"
    >
      <motion.button
        style={{ x: sx, y: sy }}
        whileTap={{ scale: 0.92 }}
        className="flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-bold text-ink"
      >
        Get magnetized <ArrowUpRight size={18} />
      </motion.button>
    </div>
  );
}

/* ---------- Animated toggle ---------- */
function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <button
      onClick={() => setOn(!on)}
      aria-pressed={on}
      className={`flex h-14 w-28 items-center rounded-full p-1.5 transition-colors duration-300 ${
        on ? "bg-lime justify-end" : "bg-white/10 justify-start"
      }`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={on ? "sun" : "moon"}
            initial={{ rotate: -90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            {on ? <Sun size={18} /> : <Moon size={18} />}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </button>
  );
}

/* ---------- Like button ---------- */
function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(128);
  const [burst, setBurst] = useState(0);

  const toggle = () => {
    setLiked((l) => !l);
    setCount((c) => (liked ? c - 1 : c + 1));
    if (!liked) setBurst((b) => b + 1);
  };

  

  return (
    <button
      onClick={toggle}
      className="relative flex items-center gap-3 rounded-full border border-white/15 px-6 py-4 hover:border-white/40 transition-colors"
    >
      <motion.span
        key={liked ? "on" : "off"}
        initial={{ scale: 0.6 }}
        animate={{ scale: [0.6, 1.4, 1] }}
        transition={{ duration: 0.4 }}
        className="flex"
      >
        <Heart
          size={22}
          className={liked ? "text-lime" : "text-paper/70"}
          fill={liked ? "currentColor" : "transparent"}
        />
      </motion.span>

      {/* particles */}
      <AnimatePresence>
        {liked &&
          Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <motion.span
                key={`${burst}-${i}`}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(angle) * 36,
                  y: Math.sin(angle) * 36,
                  opacity: 0,
                  scale: 0,
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="pointer-events-none absolute left-[38px] top-1/2 h-1.5 w-1.5 rounded-full bg-lime"
              />
            );
          })}
      </AnimatePresence>

      <span className="relative h-6 w-10 overflow-hidden font-mono">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={count}
            initial={{ y: liked ? 20 : -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: liked ? -20 : 20, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

/* ---------- Tilt card (hover effect) ---------- */
function TiltCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), {
    stiffness: 200,
    damping: 20,
  });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), {
    stiffness: 200,
    damping: 20,
  });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 800 }}>
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.04 }}
        className="grid h-44 w-64 place-items-center rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-transparent"
      >
        <motion.div style={{ translateZ: 50 }} className="text-center">
          <Sparkles className="mx-auto mb-2 text-lime" size={28} />
          <p className="font-bold">Hover me</p>
          <p className="label mt-1">3D tilt</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---------- Section ---------- */
function Tile({ label, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[260px] flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.02] p-8"
    >
      <p className="label">{label}</p>
      <div className="flex items-center justify-center py-6">{children}</div>
    </motion.div>
  );
}

export default function MicroInteractions() {
  return (
    <section id="micro" className="px-6 md:px-16 py-32">
      <SectionHeader
        index="01"
        title="Micro-interactions"
        blurb="Small details that make an interface feel alive. Go on, touch everything."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Tile label="Magnetic button">
          <MagneticButton />
        </Tile>
        <Tile label="Animated toggle">
          <Toggle />
        </Tile>
        <Tile label="Like button">
          <LikeButton />
        </Tile>
        <Tile label="Hover effect">
          <TiltCard />
        </Tile>
      </div>
    </section>
  );
}
