import { motion } from "motion/react";
import { useMotionPrefs } from "../context/MotionPrefs";
import SectionHeader from "./SectionHeader";

export default function MotionControl() {
  const { reduced, setReduced } = useMotionPrefs();

  return (
    <section id="control" className="px-6 pt-32 pb-16 md:px-16">
      <SectionHeader
        index="06"
        title="Motion control"
        blurb="Good motion is optional motion. Flip the switch and watch the whole site calm down."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-8">
          <p className="label">Reduced motion</p>

          <button
            onClick={() => setReduced(!reduced)}
            aria-pressed={reduced}
            aria-label="Toggle reduced motion"
            className={`flex h-16 w-32 items-center rounded-full p-2 transition-colors duration-300 ${
              reduced ? "justify-end bg-lime" : "justify-start bg-white/10"
            }`}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="h-12 w-12 rounded-full bg-ink"
            />
          </button>

          <p className="max-w-sm text-paper/60">
            {reduced
              ? "On. Transforms and layout animations are disabled everywhere. Opacity and colour still fade."
              : "Off. Everything moves. Turn it on to respect users who get motion sick."}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
          <p className="label mb-10">Live preview</p>
          <div className="flex items-center justify-around py-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="h-20 w-20 rounded-2xl bg-lime"
            />
            <motion.div
              animate={{ y: [0, -40, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-16 w-16 rounded-full bg-paper"
            />
            <motion.div
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="h-16 w-16 rounded-full border-2 border-lime"
            />
          </div>
        </div>
      </div>

      <footer className="mt-24 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
        <p className="label">Motion Playground</p>
        <p className="label">Built with Motion for React</p>
      </footer>
    </section>
  );
}
