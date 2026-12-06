import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Check, Trash2 } from "lucide-react";

const HOLD_SECONDS = 1.2;

export default function HoldToConfirm({
  label = "Hold to delete",
  doneLabel = "Deleted",
  resetAfter = 1800, // ms; set to 0 to stay confirmed
  onConfirm,
}) {
  const progress = useMotionValue(0);
  const run = useRef(null);
  const [done, setDone] = useState(false);

  // the filled layer is revealed left to right
  const clipPath = useTransform(progress, (p) => `inset(0 ${(1 - p) * 100}% 0 0)`);

  const start = () => {
    if (done) return;
    run.current?.stop();
    run.current = animate(progress, 1, {
      duration: HOLD_SECONDS * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        setDone(true);
        onConfirm?.();
        if (resetAfter) {
          setTimeout(() => {
            setDone(false);
            animate(progress, 0, { duration: 0.3 });
          }, resetAfter);
        }
      },
    });
  };

  // letting go early rewinds the fill, so nothing is confirmed by accident
  const cancel = () => {
    if (done) return;
    run.current?.stop();
    run.current = animate(progress, 0, { duration: 0.35, ease: "easeOut" });
  };

  const content = done ? (
    <>
      <Check size={18} /> {doneLabel}
    </>
  ) : (
    <>
      <Trash2 size={18} /> {label}
    </>
  );

  return (
    <motion.button
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) start();
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") cancel();
      }}
      whileTap={{ scale: 0.97 }}
      className="relative touch-none overflow-hidden rounded-full border border-paper/20 px-8 py-4 font-bold select-none"
    >
      <span className="relative flex items-center justify-center gap-2">{content}</span>

      <motion.span
        aria-hidden
        style={{ clipPath }}
        className="absolute inset-0 flex items-center justify-center gap-2 bg-accent text-ink"
      >
        {content}
      </motion.span>
    </motion.button>
  );
}
