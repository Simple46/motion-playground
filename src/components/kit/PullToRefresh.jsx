import { useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { RefreshCw } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const THRESHOLD = 70; // how far you must pull (px) to trigger a refresh
const HOLD = 56; // where the content rests while loading

// onRefresh: async function. The spinner stays until it resolves.
export default function PullToRefresh({ onRefresh, children }) {
  const { spring } = useMotionTheme();
  const y = useMotionValue(0);
  const [refreshing, setRefreshing] = useState(false);

  // the indicator reacts to the pull, so it feels attached to your finger
  const opacity = useTransform(y, [0, 24, THRESHOLD], [0, 0.6, 1]);
  const scale = useTransform(y, [0, THRESHOLD], [0.6, 1]);
  const rotate = useTransform(y, [0, THRESHOLD], [0, 270]);

  const handleDragEnd = async () => {
    if (y.get() < THRESHOLD) return; // not far enough: it springs back by itself

    setRefreshing(true);
    animate(y, HOLD, spring);

    try {
      await onRefresh?.();
    } finally {
      await animate(y, 0, spring);
      setRefreshing(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-paper/10">
      <motion.div
        aria-hidden
        style={{ opacity, scale }}
        className="absolute top-4 left-1/2 -ml-5 grid h-10 w-10 place-items-center rounded-full bg-accent text-ink"
      >
        <motion.span style={{ rotate }} className="flex">
          <motion.span
            animate={refreshing ? { rotate: 360 } : { rotate: 0 }}
            transition={
              refreshing
                ? { repeat: Infinity, duration: 0.8, ease: "linear" }
                : { duration: 0.2 }
            }
            className="flex"
          >
            <RefreshCw size={18} />
          </motion.span>
        </motion.span>
      </motion.div>

      <motion.div
        drag={refreshing ? false : "y"}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        style={{ y }}
        className="relative cursor-grab bg-ink active:cursor-grabbing"
      >
        {children}
      </motion.div>

      {refreshing && (
        <span role="status" className="sr-only">
          Refreshing
        </span>
      )}
    </div>
  );
}
