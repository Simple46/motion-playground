import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Layers, Gauge, Shapes, X } from "lucide-react";
import SectionHeader from "./SectionHeader";

const items = [
  {
    id: "springs",
    icon: Zap,
    tag: "Physics",
    title: "Springs",
    body: "Spring animations have no fixed duration. They react to velocity, so interrupting one midway still feels natural instead of snapping.",
  },
  {
    id: "layout",
    icon: Layers,
    tag: "Layout",
    title: "Layout",
    body: "Add the layout prop and Motion animates any size or position change using transforms. No manual measuring needed.",
  },
  {
    id: "gestures",
    icon: Gauge,
    tag: "Gestures",
    title: "Gestures",
    body: "Hover, tap, focus and drag are first-class props. whileHover and whileTap work on any motion element.",
  },
  {
    id: "shared",
    icon: Shapes,
    tag: "Shared",
    title: "Shared elements",
    body: "This card expanding is a shared layout animation. Two elements with the same layoutId morph into each other.",
  },
];

export default function LayoutCards() {
  const [active, setActive] = useState(null);
  const current = items.find((i) => i.id === active);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="layout" className="px-6 md:px-16 py-32">
      <SectionHeader
        index="03"
        title="Layout transformation"
        blurb="Click a card. Click away to send it back."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {items.map(({ id, icon: Icon, tag, title }) => (
          <motion.button
            key={id}
            layoutId={`card-${id}`}
            onClick={() => setActive(id)}
            style={{ borderRadius: 24 }}
            whileHover={{ y: -6 }}
            className="flex min-h-[220px] flex-col justify-between border border-white/10 bg-white/[0.02] p-8 text-left"
          >
            <motion.div layoutId={`icon-${id}`} className="w-fit">
              <Icon className="text-lime" size={32} />
            </motion.div>
            <div>
              <motion.p layoutId={`tag-${id}`} className="label mb-2">
                {tag}
              </motion.p>
              <motion.h3
                layoutId={`title-${id}`}
                className="text-3xl font-bold tracking-tight"
              >
                {title}
              </motion.h3>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <div
            key="modal"
            className="fixed inset-0 z-[60] grid place-items-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              layoutId={`card-${current.id}`}
              style={{ borderRadius: 24 }}
              className="relative w-full max-w-2xl border border-lime/40 bg-ink p-8 md:p-12"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-6 top-6 rounded-full border border-white/15 p-2 hover:border-lime hover:text-lime transition-colors"
              >
                <X size={18} />
              </button>

              <motion.div
                layoutId={`icon-${current.id}`}
                className="mb-16 w-fit"
              >
                <current.icon className="text-lime" size={44} />
              </motion.div>

              <motion.p layoutId={`tag-${current.id}`} className="label mb-3">
                {current.tag}
              </motion.p>
              <motion.h3
                layoutId={`title-${current.id}`}
                className="mb-6 text-5xl font-bold tracking-tight"
              >
                {current.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.25 } }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="max-w-lg text-lg text-paper/70"
              >
                {current.body}
              </motion.p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
