import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { Bell } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const SWING = [0, -18, 16, -12, 9, -5, 2, 0];

export default function NotificationBell({ count = 0, onClick }) {
  const { spring } = useMotionTheme();
  const [scope, animate] = useAnimate();
  const previous = useRef(count);

  // swing whenever the count goes up
  useEffect(() => {
    if (count > previous.current) {
      animate(scope.current, { rotate: SWING }, { duration: 0.8, ease: "easeInOut" });
    }
    previous.current = count;
  }, [count, animate, scope]);

  return (
    <button
      onClick={onClick}
      aria-label={`Notifications, ${count} unread`}
      className="relative grid h-16 w-16 place-items-center rounded-full border border-paper/15 transition-colors hover:border-accent"
    >
      {/* ping ring */}
      {count > 0 && (
        <motion.span
          key={`ping-${count}`}
          initial={{ scale: 0.7, opacity: 0.6 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-full border border-accent"
        />
      )}

      {/* the bell pivots from its top edge */}
      <span ref={scope} style={{ transformOrigin: "50% 0%" }} className="flex">
        <Bell size={26} />
      </span>

      {/* badge: re-mounts on every change, so the number pops in */}
      <AnimatePresence mode="popLayout" initial={false}>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.3, y: 6, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={spring}
            className="absolute -top-1 -right-1 grid h-6 min-w-6 place-items-center rounded-full bg-accent px-1.5 font-mono text-xs font-bold text-ink"
          >
            {count > 99 ? "99+" : count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
