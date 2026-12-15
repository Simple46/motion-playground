import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

// The circle grows from the centre of the button (top right, 16px in, 44px wide)
const ORIGIN = "calc(100% - 38px) 38px";
const BAR_SHIFT = 6; // bar height (2px) + gap (4px)

const top = { closed: { y: 0, rotate: 0 }, open: { y: BAR_SHIFT, rotate: 45 } };
const middle = { closed: { opacity: 1, scaleX: 1 }, open: { opacity: 0, scaleX: 0 } };
const bottom = { closed: { y: 0, rotate: 0 }, open: { y: -BAR_SHIFT, rotate: -45 } };

// Place inside a `relative` container. For a full-page menu pass
// overlayClassName="fixed inset-0" and buttonClassName="fixed top-4 right-4".
export default function MorphMenu({
  items,
  onSelect,
  overlayClassName = "absolute inset-0",
  buttonClassName = "absolute top-4 right-4",
}) {
  const [open, setOpen] = useState(false);
  const { spring, tween, stagger } = useMotionTheme();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const list = {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: tween.duration * 0.5 },
    },
  };
  const row = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: tween },
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        animate={open ? "open" : "closed"}
        aria-expanded={open}
        aria-controls="morph-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className={`${buttonClassName} z-20 grid h-11 w-11 place-items-center rounded-full border transition-colors ${
          open
            ? "border-ink/30 text-ink"
            : "border-paper/20 bg-ink/70 text-paper backdrop-blur-md"
        }`}
      >
        <span className="flex h-5 w-5 flex-col items-center justify-center gap-1">
          <motion.span
            variants={top}
            transition={spring}
            className="block h-0.5 w-5 rounded-full bg-current"
          />
          <motion.span
            variants={middle}
            transition={spring}
            className="block h-0.5 w-5 rounded-full bg-current"
          />
          <motion.span
            variants={bottom}
            transition={spring}
            className="block h-0.5 w-5 rounded-full bg-current"
          />
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="morph-menu"
            initial={{ clipPath: `circle(0% at ${ORIGIN})` }}
            animate={{ clipPath: `circle(150% at ${ORIGIN})` }}
            exit={{ clipPath: `circle(0% at ${ORIGIN})` }}
            transition={{ duration: tween.duration * 1.2, ease: tween.ease }}
            className={`${overlayClassName} z-10 overflow-hidden bg-accent text-ink`}
          >
            <motion.ul
              variants={list}
              initial="hidden"
              animate="show"
              className="flex h-full flex-col justify-center gap-1 p-8"
            >
              {items.map((item, i) => (
                <motion.li key={item.label} variants={row}>
                  <motion.button
                    whileHover={{ x: 8 }}
                    transition={spring}
                    onClick={() => {
                      onSelect?.(item);
                      setOpen(false);
                    }}
                    className="flex w-full items-baseline gap-4 py-2 text-left text-4xl font-bold tracking-tight"
                  >
                    <span className="font-mono text-xs opacity-50">0{i + 1}</span>
                    {item.label}
                  </motion.button>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
