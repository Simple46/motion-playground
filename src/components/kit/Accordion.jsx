import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  const { spring, tween } = useMotionTheme();

  return (
    <div className="divide-y divide-paper/10 rounded-2xl border border-paper/10">
      {items.map((item, i) => {
        const isOpen = open === i;

        return (
          <div key={item.title}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold"
            >
              {item.title}
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={spring}>
                <ChevronDown size={18} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={tween}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-paper/60">{item.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
