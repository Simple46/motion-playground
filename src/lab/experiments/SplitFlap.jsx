import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const COLS = 10;
const CYCLE_MS = 4500;

const PHRASES = [
  ["MOTION", "PLAYGROUND"],
  ["NOW", "BOARDING"],
  ["GATE 12", "ON TIME"],
  ["WELCOME", "HOME"],
];

let flipCount = 0; // unique key for every flip, so each one restarts its animation

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const nextChar = (c) => CHARS[(CHARS.indexOf(c) + 1) % CHARS.length];
const safeChar = (c) => (CHARS.includes(c) ? c : " ");

const center = (text) => {
  const pad = Math.max(0, Math.floor((COLS - text.length) / 2));
  return (" ".repeat(pad) + text).padEnd(COLS, " ").slice(0, COLS);
};

// One half of a character. The glyph is twice the height of the half and
// anchored top or bottom, so each half shows exactly its part of the letter.
function Half({ char, part }) {
  const top = part === "top";

  return (
    <div
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-paper) 14%, var(--color-ink))",
      }}
      className={`relative h-full w-full overflow-hidden ${top ? "rounded-t-lg" : "rounded-b-lg"}`}
    >
      <div
        className={`absolute inset-x-0 flex h-[200%] items-center justify-center ${
          top ? "top-0" : "bottom-0"
        }`}
      >
        {char === " " ? "\u00A0" : char}
      </div>
    </div>
  );
}

function Flap({ target, flipTime, delay }) {
  const [settled, setSettled] = useState(" ");
  const [step, setStep] = useState(null); // { from, to, id } while a flip is running
  const settledRef = useRef(" ");

  // walk from the current letter to the target, one flip at a time
  useEffect(() => {
    let cancelled = false;

    (async () => {
      await sleep(delay * 1000);
      let current = settledRef.current;

      while (!cancelled && current !== target) {
        const to = nextChar(current);
        setStep({ from: current, to, id: ++flipCount });
        await sleep(flipTime * 1000);
        if (cancelled) return;

        current = to;
        settledRef.current = to;
        setSettled(to);
        setStep(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [target, flipTime, delay]);

  return (
    <div
      style={{ perspective: "12em" }}
      className="relative h-[1.4em] w-[0.9em] font-mono leading-none font-bold text-paper"
    >
      {/* static halves: the new letter on top, the old one below */}
      <div className="absolute inset-x-0 top-0 h-1/2">
        <Half char={step ? step.to : settled} part="top" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/2">
        <Half char={step ? step.from : settled} part="bottom" />
      </div>

      {step && (
        <>
          {/* the old top half folds down... */}
          <motion.div
            key={`top-${step.id}`}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: flipTime / 2, ease: "easeIn" }}
            style={{ transformOrigin: "50% 100%", backfaceVisibility: "hidden" }}
            className="absolute inset-x-0 top-0 h-1/2"
          >
            <Half char={step.from} part="top" />
          </motion.div>

          {/* ...and the new bottom half swings into place */}
          <motion.div
            key={`bottom-${step.id}`}
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: flipTime / 2, delay: flipTime / 2, ease: "easeOut" }}
            style={{ transformOrigin: "50% 0%", backfaceVisibility: "hidden" }}
            className="absolute inset-x-0 bottom-0 h-1/2"
          >
            <Half char={step.to} part="bottom" />
          </motion.div>
        </>
      )}

      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-ink" />
    </div>
  );
}

export default function SplitFlap({
  flipTime = 0.12,
  stagger = 0.03,
  auto = true,
  demo = false,
}) {
  const [index, setIndex] = useState(0);
  const cycle = auto || demo;

  useEffect(() => {
    if (!cycle) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % PHRASES.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [cycle]);

  const rows = PHRASES[index].map(center);

  return (
    <div className="@container flex h-full w-full flex-col items-center justify-center gap-6 p-4">
      <div className="space-y-[0.35em] text-[clamp(0.9rem,7cqw,4rem)]">
        {rows.map((row, r) => (
          <div key={r} className="flex justify-center gap-[0.12em]">
            {row.split("").map((char, c) => (
              <Flap
                key={c}
                target={safeChar(char)}
                flipTime={flipTime}
                delay={(r * COLS + c) * stagger}
              />
            ))}
          </div>
        ))}
      </div>

      {!demo && (
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % PHRASES.length)}
          className="label rounded-full border border-paper/20 px-5 py-2.5 transition-colors hover:border-accent hover:text-accent"
        >
          Next message
        </button>
      )}
    </div>
  );
}
