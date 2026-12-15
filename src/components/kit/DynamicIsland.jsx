import { AnimatePresence, motion } from "motion/react";
import { Check, Phone, PhoneOff, Timer as TimerIcon } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const pad = (n) => String(n).padStart(2, "0");
const clock = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;

function View({ mode, seconds, onAction }) {
  if (mode === "timer") {
    return (
      <div className="flex h-11 items-center gap-3 px-4">
        <TimerIcon size={16} />
        <span className="font-mono text-sm font-bold tabular-nums">{clock(seconds)}</span>
      </div>
    );
  }

  if (mode === "success") {
    return (
      <div className="flex h-11 items-center gap-2 px-4">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-accent">
          <Check size={14} />
        </span>
        <span className="text-sm font-bold">Payment sent</span>
      </div>
    );
  }

  if (mode === "call") {
    return (
      <div className="flex w-[300px] max-w-[80vw] items-center gap-3 p-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-bold text-accent">
          A
        </span>
        <div className="min-w-0 flex-1">
          <p className="label !text-ink/60">Incoming call</p>
          <p className="truncate font-bold">Amaka Obi</p>
        </div>
        <button
          onClick={() => onAction?.("decline")}
          aria-label="Decline"
          className="grid h-10 w-10 place-items-center rounded-full bg-red-500 text-white"
        >
          <PhoneOff size={16} />
        </button>
        <button
          onClick={() => onAction?.("accept")}
          aria-label="Accept"
          className="grid h-10 w-10 place-items-center rounded-full bg-accent text-ink"
        >
          <Phone size={16} />
        </button>
      </div>
    );
  }

  // idle
  return (
    <div className="flex h-9 w-28 items-center justify-center gap-2">
      <span className="h-2 w-2 rounded-full bg-ink/70" />
      <span className="h-1.5 w-10 rounded-full bg-ink/20" />
    </div>
  );
}

// mode: "idle" | "timer" | "call" | "success"
export default function DynamicIsland({ mode = "idle", seconds = 0, onAction }) {
  const { spring } = useMotionTheme();

  return (
    <motion.div
      layout
      transition={spring}
      style={{ borderRadius: 28 }}
      aria-live="polite"
      className="relative inline-flex overflow-hidden bg-paper text-ink shadow-lg"
    >
      {/* popLayout crossfades the content while the container resizes */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={mode}
          initial={{ opacity: 0, scale: 0.85, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.85, filter: "blur(6px)" }}
          transition={{ duration: 0.25 }}
        >
          <View mode={mode} seconds={seconds} onAction={onAction} />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
