import { useEffect, useMemo, useRef } from "react";
import { motion } from "motion/react";
import { tone } from "../../arcade/sound";
import { speak, stopSpeaking } from "../../lab/celebrationSound";

const NOTES = [523, 659, 784, 1047];
const rand = (min, max) => min + Math.random() * (max - min);

const HEART =
  "M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z";

export default function ThanksScene({ card, accent, phase, quiet, greeting, onDone }) {
  const timers = useRef([]);

  useEffect(() => {
    const pending = timers.current;
    const later = (fn, ms) => pending.push(setTimeout(fn, ms));

    // the box shakes, then the lid flies off and the chime plays
    if (!quiet)
      NOTES.forEach((note, i) =>
        later(() => tone(note, 500, "triangle", 0.12), 1000 + i * 130)
      );
    if (card.voice && !quiet) later(() => speak(greeting), 1700);
    later(onDone, 3200);

    return () => {
      pending.forEach(clearTimeout);
      stopSpeaking();
    };
  }, []);

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: rand(10, 90),
        size: rand(14, 28),
        duration: rand(4, 7),
        delay: 1.1 + rand(0, 3),
        color: i % 3 === 0 ? "#ffffff" : accent,
      })),
    [accent]
  );

  const ray = `repeating-conic-gradient(from 0deg, ${accent}55 0 8deg, transparent 8deg 24deg)`;
  const fade = "radial-gradient(circle, #000 20%, transparent 70%)";

  return (
    <div className="absolute inset-0">
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.4, rotate: 0 }}
        animate={{ opacity: phase === "open" ? 0.35 : 0.9, scale: 1, rotate: 360 }}
        transition={{
          opacity: { duration: 1.2, delay: 1 },
          scale: { duration: 1.2, delay: 1 },
          rotate: { duration: 24, repeat: Infinity, ease: "linear" },
        }}
        style={{ background: ray, maskImage: fade, WebkitMaskImage: fade }}
        className="absolute top-1/2 left-1/2 h-[120cqw] w-[120cqw] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      <motion.div
        animate={{ opacity: phase === "open" ? 0.2 : 1 }}
        transition={{ duration: 0.6 }}
        className="absolute top-1/2 left-1/2 w-[34cqw] max-w-[12rem] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.svg
          viewBox="0 0 120 120"
          className="w-full overflow-visible"
          aria-hidden
          animate={{ rotate: [0, -5, 5, -4, 4, 0] }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <rect x="20" y="55" width="80" height="55" rx="4" fill={accent} />
          <rect x="54" y="55" width="12" height="55" fill="#fff" opacity="0.85" />

          <motion.g
            initial={{ y: 0, rotate: 0, opacity: 1 }}
            animate={{ y: -90, rotate: -22, opacity: 0 }}
            transition={{ delay: 0.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
          >
            <rect x="14" y="38" width="92" height="20" rx="4" fill={accent} />
            <rect
              x="14"
              y="38"
              width="92"
              height="20"
              rx="4"
              fill="#000"
              opacity="0.18"
            />
            <rect x="54" y="38" width="12" height="20" fill="#fff" opacity="0.85" />
            <ellipse
              cx="45"
              cy="30"
              rx="14"
              ry="9"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
            />
            <ellipse
              cx="75"
              cy="30"
              rx="14"
              ry="9"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
            />
          </motion.g>
        </motion.svg>
      </motion.div>

      {hearts.map((h, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ y: ["0cqw", "-60cqw"], opacity: [0, 1, 0] }}
          transition={{
            y: {
              duration: h.duration,
              repeat: Infinity,
              ease: "easeOut",
              delay: h.delay,
            },
            opacity: {
              duration: h.duration,
              repeat: Infinity,
              ease: "easeOut",
              delay: h.delay,
              times: [0, 0.2, 1],
            },
          }}
          style={{ left: `${h.x}%`, width: h.size, height: h.size }}
          className="pointer-events-none absolute top-[55%]"
        >
          <path d={HEART} fill={h.color} />
        </motion.svg>
      ))}
    </div>
  );
}
