import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Check, ChevronsRight } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const HANDLE = 56;
const PAD = 4;
const COMPLETE_AT = 0.9; // slide past 90% to confirm

export default function SlideToPay({
  label = "Slide to pay",
  doneLabel = "Paid",
  resetAfter = 2200, // ms; set to 0 to stay confirmed
  onComplete,
}) {
  const { spring } = useMotionTheme();
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const range = useMotionValue(0);
  const [limit, setLimit] = useState(0);
  const [done, setDone] = useState(false);

  const progress = useTransform([x, range], ([latestX, latestRange]) =>
    latestRange ? latestX / latestRange : 0
  );
  const fillWidth = useTransform(x, (v) => v + HANDLE + PAD * 2);
  const labelOpacity = useTransform(progress, [0, 0.5], [1, 0]);

  // measure the track, and again whenever it resizes
  useEffect(() => {
    const el = trackRef.current;

    const measure = () => {
      const next = el.offsetWidth - HANDLE - PAD * 2;
      setLimit(next);
      range.set(next);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [range]);

  const complete = () => {
    if (done) return;
    setDone(true);
    animate(x, limit, spring);
    onComplete?.();

    if (resetAfter) {
      setTimeout(() => {
        setDone(false);
        animate(x, 0, spring);
      }, resetAfter);
    }
  };

  const handleDragEnd = () => {
    if (progress.get() >= COMPLETE_AT) complete();
    else animate(x, 0, spring);
  };

  return (
    <div
      ref={trackRef}
      className="relative h-16 w-full overflow-hidden rounded-full border border-paper/15"
    >
      {/* fill grows with the handle */}
      <motion.div
        style={{ width: fillWidth }}
        className="absolute inset-y-0 left-0 rounded-full bg-accent/25"
      />

      <motion.p
        style={{ opacity: done ? 1 : labelOpacity }}
        className={`absolute inset-0 grid place-items-center text-sm font-bold ${
          done ? "text-accent" : "text-paper/70"
        }`}
      >
        {done ? doneLabel : label}
      </motion.p>

      <motion.div
        role="button"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            complete();
          }
        }}
        drag={done ? false : "x"}
        dragConstraints={{ left: 0, right: limit }}
        dragElastic={0}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        style={{ x, width: HANDLE, height: HANDLE, top: PAD, left: PAD }}
        className="absolute grid cursor-grab place-items-center rounded-full bg-accent text-ink active:cursor-grabbing"
      >
        {done ? <Check size={22} /> : <ChevronsRight size={22} />}
      </motion.div>
    </div>
  );
}
