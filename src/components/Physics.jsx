import { useRef, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw, Magnet } from "lucide-react";
import SectionHeader from "./SectionHeader";

const objects = [
  { left: "12%", top: "20%", cls: "h-24 w-24 rounded-full bg-lime" },
  {
    left: "38%",
    top: "55%",
    cls: "h-20 w-32 rounded-full border-2 border-paper/50",
  },
  { left: "62%", top: "18%", cls: "h-24 w-24 rounded-3xl bg-paper" },
  {
    left: "78%",
    top: "56%",
    cls: "h-24 w-24 bg-lime",
    style: { clipPath: "polygon(50% 0, 100% 100%, 0 100%)" },
  },
  {
    left: "25%",
    top: "68%",
    cls: "h-16 w-16 rounded-2xl border-2 border-lime",
  },
];

export default function Physics() {
  const area = useRef(null);
  const [resetKey, setResetKey] = useState(0);
  const [snap, setSnap] = useState(false);

  return (
    <section id="physics" className="px-6 md:px-16 py-32">
      <SectionHeader
        index="05"
        title="Drag & physics"
        blurb="Grab something. Throw it at the wall."
      />

      <div className="mb-4 flex gap-3">
        <button
          onClick={() => setResetKey((k) => k + 1)}
          className="label flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 transition-colors hover:border-lime hover:text-lime"
        >
          <RotateCcw size={14} /> Reset
        </button>
        <button
          onClick={() => setSnap((s) => !s)}
          aria-pressed={snap}
          className={`label flex items-center gap-2 rounded-full border px-4 py-2 transition-colors ${
            snap
              ? "border-lime bg-lime !text-ink"
              : "border-white/15 hover:border-lime hover:text-lime"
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

        {objects.map((o, i) => (
          <motion.div
            key={`${resetKey}-${i}`}
            drag
            dragConstraints={area}
            dragElastic={0.55}
            dragSnapToOrigin={snap}
            dragTransition={{ bounceStiffness: 400, bounceDamping: 14 }}
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 14,
              delay: i * 0.08,
            }}
            whileHover={{ scale: 1.06 }}
            whileDrag={{ scale: 1.15, zIndex: 10 }}
            style={{ left: o.left, top: o.top, ...o.style }}
            className={`absolute cursor-grab touch-none active:cursor-grabbing ${o.cls}`}
          />
        ))}
      </div>
    </section>
  );
}
