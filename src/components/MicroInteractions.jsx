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
import Reveal from "./kit/Reveal";
import { useMotionTheme } from "../hooks/useMotionTheme";

/* ---------- Magnetic button ---------- */
function MagneticButton() {
  const { spring, config } = useMotionTheme();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // light mass so the button keeps up with the pointer
  const sx = useSpring(x, { ...config, mass: 0.2 });
  const sy = useSpring(y, { ...config, mass: 0.2 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.4);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.4);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="-m-10 inline-block p-10"
    >
      <motion.button
        style={{ x: sx, y: sy }}
        whileTap={{ scale: 0.92 }}
        transition={spring}
        className="flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-bold text-ink"
      >
        Get magnetized <ArrowUpRight size={18} />
      </motion.button>
    </div>
  );
}

/* ---------- Animated toggle ---------- */
function Toggle() {
  const { spring, tween } = useMotionTheme();
  const [on, setOn] = useState(true);

  return (
    <button
      onClick={() => setOn(!on)}
      aria-pressed={on}
      className={`flex h-14 w-28 items-center rounded-full p-1.5 transition-colors duration-300 ${
        on ? "justify-end bg-accent" : "justify-start bg-white/10"
      }`}
    >
      <motion.span
        layout
        transition={spring}
        className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={on ? "sun" : "moon"}
            initial={{ rotate: -90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0, opacity: 0 }}
            transition={{ ...tween, duration: tween.duration * 0.35 }}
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
const PARTICLES = 8;

function LikeButton() {
  const { tween } = useMotionTheme();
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
      className="relative flex items-center gap-3 rounded-full border border-white/15 px-6 py-4 transition-colors hover:border-white/40"
    >
      <motion.span
        key={liked ? "on" : "off"}
        animate={{ scale: [0.6, 1.4, 1] }}
        transition={{ ...tween, duration: tween.duration * 0.6 }}
        className="flex"
      >
        <Heart
          size={22}
          className={liked ? "text-accent" : "text-paper/70"}
          fill={liked ? "currentColor" : "transparent"}
        />
      </motion.span>

      <AnimatePresence>
        {liked &&
          Array.from({ length: PARTICLES }).map((_, i) => {
            const angle = (i / PARTICLES) * Math.PI * 2;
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
                transition={tween}
                className="pointer-events-none absolute top-1/2 left-[38px] h-1.5 w-1.5 rounded-full bg-accent"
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
            transition={{ ...tween, duration: tween.duration * 0.4 }}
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
  const { spring, config } = useMotionTheme();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), config);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), config);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 800 }}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.04 }}
        transition={spring}
        className="grid h-44 w-64 place-items-center rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-transparent"
      >
        <motion.div style={{ translateZ: 50 }} className="text-center">
          <Sparkles className="mx-auto mb-2 text-accent" size={28} />
          <p className="font-bold">Hover me</p>
          <p className="label mt-1">3D tilt</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---------- Section ---------- */
function Tile({ label, delay, children }) {
  return (
    <Reveal delay={delay} y={40}>
      <div className="flex min-h-[260px] flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.02] p-8">
        <p className="label">{label}</p>
        <div className="flex items-center justify-center py-6">{children}</div>
      </div>
    </Reveal>
  );
}

export default function MicroInteractions() {
  const { stagger } = useMotionTheme();

  const tiles = [
    { label: "Magnetic button", content: <MagneticButton /> },
    { label: "Animated toggle", content: <Toggle /> },
    { label: "Like button", content: <LikeButton /> },
    { label: "Hover effect", content: <TiltCard /> },
  ];

  return (
    <section id="micro" className="px-6 py-32 md:px-16">
      <SectionHeader
        index="01"
        title="Micro-interactions"
        blurb="Small details that make an interface feel alive. Go on, touch everything."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {tiles.map((tile, i) => (
          <Tile key={tile.label} label={tile.label} delay={i * stagger}>
            {tile.content}
          </Tile>
        ))}
      </div>
    </section>
  );
}
