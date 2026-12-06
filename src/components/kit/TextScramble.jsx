/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?";
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// `trigger`: change it (for example a counter) to play the effect again
export default function TextScramble({
  text,
  duration = 1200,
  trigger = 0,
  className = "",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView) return undefined;

    const el = ref.current;
    setStarted(true);

    if (reduced) {
      el.textContent = text;
      return undefined;
    }

    // every character gets its own settle time, left to right with jitter
    const chars = text.split("").map((char, i) => ({
      char,
      settleAt: (i / text.length) * duration * 0.7 + Math.random() * duration * 0.3,
      glyph: randomGlyph(),
    }));

    const startedAt = performance.now();
    let frame;

    const tick = (now) => {
      const elapsed = now - startedAt;
      let settled = 0;

      el.textContent = chars
        .map((c) => {
          if (c.char === " " || elapsed >= c.settleAt) {
            settled += 1;
            return c.char;
          }
          if (Math.random() < 0.3) c.glyph = randomGlyph();
          return c.glyph;
        })
        .join("");

      if (settled < chars.length) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, text, duration, trigger, reduced]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        ref={ref}
        aria-hidden
        style={{ visibility: started ? "visible" : "hidden" }}
        className={className}
      >
        {text}
      </span>
    </>
  );
}
