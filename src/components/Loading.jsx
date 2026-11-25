/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { RotateCcw, Sparkles } from "lucide-react";
import SectionHeader from "./SectionHeader";

/* ---------- Skeleton ---------- */
function Shimmer({ className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-white/[0.06] ${className}`}>
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
    </div>
  );
}

function Skeleton() {
  return (
    <motion.div
      key="skeleton"
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="space-y-5"
    >
      <div className="flex items-center gap-4">
        <Shimmer className="h-14 w-14 rounded-full" />
        <div className="flex-1 space-y-2">
          <Shimmer className="h-4 w-1/2 rounded-md" />
          <Shimmer className="h-3 w-1/3 rounded-md" />
        </div>
      </div>
      <Shimmer className="h-40 rounded-2xl" />
      <div className="flex gap-3">
        <Shimmer className="h-10 flex-1 rounded-xl" />
        <Shimmer className="h-10 flex-1 rounded-xl" />
        <Shimmer className="h-10 flex-1 rounded-xl" />
      </div>
    </motion.div>
  );
}

/* ---------- Content (staggered reveal) ---------- */
const list = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function Content() {
  return (
    <motion.div
      key="content"
      variants={list}
      initial="hidden"
      animate="show"
      className="space-y-5"
    >
      <motion.div variants={item} className="flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-lime font-bold text-ink">
          MP
        </div>
        <div>
          <p className="font-bold">Motion Playground</p>
          <p className="label">@motion.studio</p>
        </div>
      </motion.div>

      <motion.div
        variants={item}
        className="grid h-40 place-items-center rounded-2xl bg-gradient-to-br from-lime/30 via-lime/5 to-transparent"
      >
        <Sparkles className="text-lime" size={40} />
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-3 gap-3">
        {[
          ["12k", "Views"],
          ["842", "Likes"],
          ["64", "Shares"],
        ].map(([n, l]) => (
          <div
            key={l}
            className="rounded-xl border border-white/10 py-3 text-center"
          >
            <p className="font-mono text-lg font-bold">{n}</p>
            <p className="label">{l}</p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ---------- Animated tabs ---------- */
const tabs = [
  {
    id: "overview",
    label: "Overview",
    text: "Layout-aware underline. The pill follows the active tab using a shared layoutId.",
  },
  {
    id: "stats",
    label: "Stats",
    text: "Content swaps with an exit then an enter, so nothing ever jumps.",
  },
  {
    id: "activity",
    label: "Activity",
    text: "AnimatePresence with mode wait keeps transitions clean and sequential.",
  },
];

function Tabs() {
  const [active, setActive] = useState("overview");
  const current = tabs.find((t) => t.id === active);

  return (
    <div>
      <div className="flex gap-1 rounded-full border border-white/10 p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className="label relative flex-1 rounded-full px-3 py-2.5"
          >
            {active === t.id && (
              <motion.span
                layoutId="tab-pill"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-lime"
              />
            )}
            <span
              className={`relative transition-colors ${
                active === t.id ? "!text-ink" : ""
              }`}
            >
              {t.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 min-h-[120px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={current.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="text-2xl font-bold leading-snug"
          >
            {current.text}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Loading() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [loaded, setLoaded] = useState(false);
  const timer = useRef();

  const load = () => {
    setLoaded(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLoaded(true), 1800);
  };

  useEffect(() => {
    if (inView) load();
    return () => clearTimeout(timer.current);
  }, [inView]);

  return (
    <section id="loading" className="px-6 md:px-16 py-32">
      <SectionHeader
        index="04"
        title="Loading & transitions"
        blurb="Waiting should feel designed, not broken."
      />

      <div ref={ref} className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
          <div className="mb-8 flex items-center justify-between">
            <p className="label">Skeleton → content</p>
            <button
              onClick={load}
              className="label flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 transition-colors hover:border-lime hover:text-lime"
            >
              <RotateCcw size={12} /> Replay
            </button>
          </div>
          <AnimatePresence mode="wait">
            {loaded ? <Content key="c" /> : <Skeleton key="s" />}
          </AnimatePresence>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
          <p className="label mb-8">State transitions</p>
          <Tabs />
        </div>
      </div>
    </section>
  );
}
