import { useId, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

export default function Tabs({ tabs }) {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const { spring, tween } = useMotionTheme();
  const uid = useId(); // keeps the layoutId unique if several Tabs are on one page
  const active = tabs.find((t) => t.id === activeId);

  return (
    <div className="w-full">
      <div className="flex gap-1 rounded-full border border-paper/10 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveId(tab.id)}
            className="label relative flex-1 rounded-full px-3 py-2.5"
          >
            {activeId === tab.id && (
              <motion.span
                layoutId={`pill-${uid}`}
                transition={spring}
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className={`relative ${activeId === tab.id ? "!text-ink" : ""}`}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-[72px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={active.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ ...tween, duration: tween.duration / 2 }}
            className="text-lg text-paper/70"
          >
            {active.content}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
