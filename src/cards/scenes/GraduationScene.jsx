import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import Stars from "../Stars";
import { tone } from "../../arcade/sound";
import { popSound, speak, stopSpeaking } from "../../lab/celebrationSound";

const GOLD = "#f5c451";

function Mortarboard({ color }) {
  return (
    <svg viewBox="0 0 120 90" className="w-full" aria-hidden>
      <path d="M30 44 v20 c0 10 60 10 60 0 v-20 l-30 14 z" fill={color} opacity="0.55" />
      <polygon points="60,8 116,30 60,52 4,30" fill={color} />
      <path
        d="M60 30 L104 34 v26"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="100" y="58" width="8" height="14" rx="3" fill={GOLD} />
    </svg>
  );
}

export default function GraduationScene({
  card,
  accent,
  phase,
  quiet,
  greeting,
  onDone,
}) {
  const [sparks, setSparks] = useState(false);
  const [text, setText] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    const pending = timers.current;
    const later = (fn, ms) => pending.push(setTimeout(fn, ms));

    // the cap reaches the top at about 1.3 seconds and lands at about 2.5
    later(() => {
      setSparks(true);
      if (!quiet) popSound(0, 1);
    }, 1300);
    later(() => {
      setText(true);
      if (!quiet) {
        tone(784, 300, "triangle", 0.12);
        setTimeout(() => tone(1047, 400, "triangle", 0.12), 120);
      }
    }, 2500);
    if (card.voice && !quiet) later(() => speak(greeting), 2700);
    later(onDone, 3900);

    return () => {
      pending.forEach(clearTimeout);
      stopSpeaking();
    };
  }, []);

  const rays = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const distance = 70 + (i % 3) * 22;
        return {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          size: 4 + (i % 3) * 2,
        };
      }),
    []
  );

  return (
    <div className="absolute inset-0">
      <Stars count={18} />

      <motion.div
        animate={{ opacity: phase === "open" ? 0.25 : 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0"
      >
        <motion.div
          initial={{ y: "90cqw", rotate: 0, opacity: 0 }}
          animate={{
            y: ["90cqw", "-34cqw", "0cqw", "-4cqw", "0cqw"],
            rotate: [0, 720],
            opacity: 1,
          }}
          transition={{
            y: {
              duration: 2.6,
              times: [0, 0.5, 0.8, 0.9, 1],
              ease: ["easeOut", "easeIn", "easeOut", "easeIn"],
            },
            rotate: { duration: 2.2, ease: "easeOut" },
            opacity: { duration: 0.3 },
          }}
          className="absolute top-1/2 left-1/2 w-[30cqw] max-w-[12rem] -translate-x-1/2 -translate-y-1/2"
        >
          <Mortarboard color={accent} />
        </motion.div>

        {sparks && (
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2"
            style={{ top: "calc(50% - 34cqw)" }}
          >
            {rays.map((r, i) => (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ x: r.x, y: r.y, opacity: 0, scale: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                style={{
                  width: r.size,
                  height: r.size,
                  background: i % 2 ? GOLD : "#fff",
                }}
                className="absolute rounded-full"
              />
            ))}
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-[66%] text-center">
          <p
            aria-label="Congratulations"
            className="flex justify-center text-[clamp(1.6rem,9cqw,3.2rem)] leading-none font-bold tracking-tight text-white"
          >
            {"Congratulations".split("").map((letter, i) => (
              <motion.span
                key={i}
                aria-hidden
                initial={{ y: "70%", opacity: 0 }}
                animate={{
                  y: text ? 0 : "70%",
                  opacity: text && phase === "ritual" ? 1 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 16,
                  delay: i * 0.04,
                }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
