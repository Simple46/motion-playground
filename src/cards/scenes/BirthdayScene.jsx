import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { popSound, speak, stopSpeaking, whooshSound } from "../../lab/celebrationSound";

const FLAME = "#ffc94d";
const CANDLES = [70, 85, 100, 115, 130];
const BALLOONS = [
  { x: 10, s: 46, d: 11, delay: 0 },
  { x: 26, s: 58, d: 14, delay: 2 },
  { x: 44, s: 40, d: 12, delay: 5 },
  { x: 62, s: 54, d: 15, delay: 1 },
  { x: 78, s: 44, d: 12, delay: 4 },
  { x: 90, s: 56, d: 16, delay: 7 },
];
const rand = (min, max) => min + Math.random() * (max - min);

export default function BirthdayScene({
  card,
  accent,
  phase,
  quiet,
  interactive,
  greeting,
  onDone,
}) {
  const [lit, setLit] = useState(true);
  const [party, setParty] = useState(0);
  const timers = useRef([]);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      stopSpeaking();
    };
  }, []);

  const blow = () => {
    if (!lit) return;
    setLit(false);
    setParty(1);

    if (!quiet) {
      whooshSound();
      later(() => popSound(-0.4), 500);
      later(() => popSound(0.4, 0.8), 620);
      if (card.voice) later(() => speak(greeting), 900);
    }

    later(onDone, 2100);
  };

  // in the silent preview, the candles blow themselves out
  useEffect(() => {
    if (interactive) return undefined;
    const timer = setTimeout(blow, 1500);
    return () => clearTimeout(timer);
  }, []);

  const colours = [accent, "#ffffff", FLAME, `color-mix(in srgb, ${accent} 40%, #fff)`];

  const pieces = useMemo(
    () =>
      party === 0
        ? []
        : Array.from({ length: 36 }, (_, i) => ({
            id: i,
            dx: rand(-140, 140),
            up: rand(60, 160),
            fall: rand(120, 240),
            rot: rand(-540, 540),
            w: rand(4, 7),
            h: rand(8, 13),
            color: colours[i % colours.length],
            duration: rand(1.6, 2.4),
            delay: rand(0.45, 0.65),
          })),
    [party]
  );

  return (
    <div
      onClick={interactive ? blow : undefined}
      className={`absolute inset-0 flex flex-col items-center justify-center gap-5 ${interactive && lit ? "cursor-pointer" : ""}`}
    >
      {phase === "ritual" && (
        <p
          style={{ color: accent }}
          className="max-w-[80%] text-center font-mono text-[clamp(0.7rem,2.6cqw,0.9rem)] tracking-[0.3em] uppercase"
        >
          {lit
            ? `Make a wish${card.to?.trim() ? `, ${card.to.trim()}` : ""}`
            : "Happy birthday!"}
        </p>
      )}

      <motion.div
        animate={{ opacity: phase === "open" ? 0 : 1, scale: phase === "open" ? 0.8 : 1 }}
        transition={{ duration: 0.6 }}
        className="relative aspect-square h-[42%]"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id="bc-glow">
              <stop offset="0" stopColor={FLAME} stopOpacity="0.55" />
              <stop offset="1" stopColor={FLAME} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect
            x="22"
            y="168"
            width="156"
            height="5"
            rx="2.5"
            fill="#fff"
            opacity="0.3"
          />
          <rect
            x="30"
            y="122"
            width="140"
            height="46"
            rx="9"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <rect x="52" y="84" width="96" height="42" rx="8" fill={accent} />
          <rect x="60" y="92" width="80" height="3" rx="1.5" fill="#fff" opacity="0.25" />

          {CANDLES.map((x) => (
            <rect
              key={`c-${x}`}
              x={x - 2}
              y="58"
              width="4"
              height="26"
              rx="1.5"
              fill="#fff"
            />
          ))}

          {CANDLES.map((x, i) => (
            <g key={`f-${x}`} transform={`translate(${x} 58)`}>
              <motion.circle
                r="16"
                cy="-10"
                fill="url(#bc-glow)"
                initial={false}
                animate={{ opacity: lit ? [0.7, 1, 0.8] : 0 }}
                transition={
                  lit
                    ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.2, delay: i * 0.07 }
                }
              />
              <motion.g
                style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
                initial={false}
                animate={
                  lit
                    ? {
                        scale: [1, 1.12, 0.95, 1.05, 1],
                        rotate: [-2, 3, -3, 2, -2],
                        opacity: 1,
                      }
                    : { scale: 0, opacity: 0 }
                }
                transition={
                  lit
                    ? {
                        duration: 0.7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.11,
                      }
                    : { duration: 0.25, delay: i * 0.07 }
                }
              >
                <path d="M0 0 C 4 -5 4.6 -12 0 -21 C -4.6 -12 -4 -5 0 0 Z" fill={FLAME} />
                <path
                  d="M0 -1 C 1.8 -3 2 -6 0 -9 C -2 -6 -1.8 -3 0 -1 Z"
                  fill="#fff6d6"
                />
              </motion.g>
            </g>
          ))}

          {!lit &&
            CANDLES.flatMap((x, i) =>
              [0, 1].map((k) => (
                <motion.circle
                  key={`s-${i}-${k}`}
                  cx={x}
                  cy="54"
                  fill="#fff"
                  initial={{ opacity: 0.5, y: 0, r: 1.6 }}
                  animate={{ opacity: 0, y: -34, r: 5 }}
                  transition={{
                    duration: 1.6,
                    delay: i * 0.07 + k * 0.3,
                    ease: "easeOut",
                  }}
                />
              ))
            )}
        </svg>

        <div className="pointer-events-none absolute top-[34%] left-1/2">
          {pieces.map((p) => (
            <motion.span
              key={p.id}
              aria-hidden
              initial={{ x: 0, y: 0, rotate: 0, opacity: 0 }}
              animate={{
                x: p.dx,
                y: [0, -p.up, p.fall],
                rotate: p.rot,
                opacity: [1, 1, 0],
              }}
              transition={{
                x: { duration: p.duration, delay: p.delay, ease: "easeOut" },
                y: {
                  duration: p.duration,
                  delay: p.delay,
                  times: [0, 0.4, 1],
                  ease: ["easeOut", "easeIn"],
                },
                rotate: { duration: p.duration, delay: p.delay, ease: "linear" },
                opacity: { duration: p.duration, delay: p.delay, times: [0, 0.7, 1] },
              }}
              style={{ width: p.w, height: p.h, background: p.color }}
              className="absolute rounded-[1px]"
            />
          ))}
        </div>
      </motion.div>

      {phase === "ritual" && interactive && lit && (
        <p className="label">Tap to blow out the candles</p>
      )}

      {phase === "open" &&
        BALLOONS.map((b, i) => (
          <motion.div
            key={i}
            aria-hidden
            initial={{ bottom: "-20%", opacity: 0 }}
            animate={{ bottom: ["-20%", "110%"], opacity: [0, 0.85, 0.85, 0] }}
            transition={{
              bottom: { duration: b.d, repeat: Infinity, ease: "linear", delay: b.delay },
              opacity: {
                duration: b.d,
                times: [0, 0.1, 0.85, 1],
                repeat: Infinity,
                ease: "linear",
                delay: b.delay,
              },
            }}
            style={{ left: `${b.x}%` }}
            className="pointer-events-none absolute flex -translate-x-1/2 flex-col items-center"
          >
            <span
              style={{
                width: b.s,
                height: b.s * 1.2,
                background: colours[i % colours.length],
                borderRadius: "50% 50% 50% 50% / 42% 42% 58% 58%",
              }}
            />
            <span className="block h-10 w-px bg-white/40" />
          </motion.div>
        ))}
    </div>
  );
}
