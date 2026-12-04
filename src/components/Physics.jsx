import { useRef, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw, Magnet } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { useMotionTheme } from "../hooks/useMotionTheme";

const objects = [
  { left: "12%", top: "20%", className: "h-24 w-24 rounded-full bg-accent" },
  {
    left: "38%",
    top: "55%",
    className: "h-20 w-32 rounded-full border-2 border-paper/50",
  },
  { left: "62%", top: "18%", className: "h-24 w-24 rounded-3xl bg-paper" },
  {
    left: "78%",
    top: "56%",
    className: "h-24 w-24 bg-accent",
    style: { clipPath: "polygon(50% 0, 100% 100%, 0 100%)" },
  },
  { left: "25%", top: "68%", className: "h-16 w-16 rounded-2xl border-2 border-accent" },
];

const buttonClass =
  "label flex items-center gap-2 rounded-full border px-4 py-2 transition-colors";

export default function Physics() {
  const { spring, config, stagger } = useMotionTheme();
  const area = useRef(null);
  const [resetKey, setResetKey] = useState(0);
  const [snap, setSnap] = useState(false);

  return (
    <section id="physics" className="px-6 py-32 md:px-16">
      <SectionHeader
        index="05"
        title="Drag & physics"
        blurb="Grab something. Throw it at the wall."
      />

      <div className="mb-4 flex gap-3">
        <button
          onClick={() => setResetKey((k) => k + 1)}
          className={`${buttonClass} border-white/15 hover:border-accent hover:text-accent`}
        >
          <RotateCcw size={14} /> Reset
        </button>
        <button
          onClick={() => setSnap((s) => !s)}
          aria-pressed={snap}
          className={`${buttonClass} ${
            snap
              ? "border-accent bg-accent !text-ink"
              : "border-white/15 hover:border-accent hover:text-accent"
          }`}
        >
          <Magnet size={14} /> Snap back {snap ? "on" : "off"}
        </button>
      </div>

      <div
        ref={area}
        className="relative h-[460px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]"
      >
        <p className="label absolute bottom-4 left-6">Drag area</p>

        {objects.map((obj, i) => (
          <motion.div
            key={`${resetKey}-${i}`}
            drag
            dragConstraints={area}
            dragElastic={0.55}
            dragSnapToOrigin={snap}
            dragTransition={{
              bounceStiffness: config.stiffness,
              bounceDamping: config.damping,
            }}
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: { ...spring, delay: i * stagger },
            }}
            transition={spring}
            whileHover={{ scale: 1.06 }}
            whileDrag={{ scale: 1.15, zIndex: 10 }}
            style={{ left: obj.left, top: obj.top, ...obj.style }}
            className={`absolute cursor-grab touch-none active:cursor-grabbing ${obj.className}`}
          />
        ))}
      </div>
    </section>
  );
}
