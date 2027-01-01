import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { tone } from "../../arcade/sound";
import { popSound, speak, stopSpeaking, whooshSound } from "../celebrationSound";
import SoundToggle from "../SoundToggle";

const FLAME = "#ffc94d";
const CONFETTI = ["var(--color-accent)", "var(--color-paper)", FLAME];
const WORDS = ["Happy", "Birthday"];
const rand = (min, max) => min + Math.random() * (max - min);

function Flame({ x, lit, index, flicker }) {
  return (
    <g transform={`translate(${x} 58)`}>
      <motion.circle
        r="16"
        cy="-10"
        fill="url(#bd-glow)"
        initial={false}
        animate={{ opacity: lit ? [0.7, 1, 0.8] : 0 }}
        transition={
          lit
            ? { duration: flicker * 1.3, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.2, delay: index * 0.07 }
        }
      />
      <motion.g
        style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
        initial={false}
        animate={
          lit
            ? { scale: [1, 1.12, 0.95, 1.05, 1], rotate: [-2, 3, -3, 2, -2], opacity: 1 }
            : { scale: 0, opacity: 0 }
        }
        transition={
          lit
            ? {
                duration: flicker,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.11,
              }
            : { duration: 0.25, delay: index * 0.07 }
        }
      >
        <path d="M0 0 C 4 -5 4.6 -12 0 -21 C -4.6 -12 -4 -5 0 0 Z" fill={FLAME} />
        <path d="M0 -1 C 1.8 -3 2 -6 0 -9 C -2 -6 -1.8 -3 0 -1 Z" fill="#fff6d6" />
      </motion.g>
    </g>
  );
}

export default function BirthdayCandles({
  candles = 5,
  flicker = 0.7,
  confetti = 34,
  demo = false,
}) {
  const [lit, setLit] = useState(true);
  const [party, setParty] = useState(0);
  const litRef = useRef(true);
  const timers = useRef([]);

  useEffect(() => {
    litRef.current = lit;
  }, [lit]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      stopSpeaking();
    };
  }, []);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const blow = () => {
    setLit(false);
    setParty((p) => p + 1);
    if (demo) return; // the small previews in the Lab grid stay silent

    whooshSound(); // the puff of air
    later(() => popSound(-0.4), 500); // two party poppers
    later(() => popSound(0.4, 0.8), 620);
    later(() => speak("Happy birthday!", { pitch: 1.15 }), 1000); // then the voice
  };

  const relight = () => {
    setLit(true);
    if (!demo) tone(784, 120, "triangle", 0.1);
  };

  const toggle = () => (litRef.current ? blow() : relight());

  // demo mode: blow out, wait, relight, over and over
  useEffect(() => {
    if (!demo) return undefined;
    const id = setInterval(() => (litRef.current ? blow() : relight()), 2800);
    return () => clearInterval(id);
  }, [demo]);

  const xs = Array.from({ length: candles }, (_, i) =>
    candles === 1 ? 100 : 66 + (i * 68) / (candles - 1)
  );

  const pieces = useMemo(
    () =>
      party === 0
        ? []
        : Array.from({ length: confetti }, (_, i) => ({
            id: i,
            dx: rand(-130, 130),
            up: rand(50, 150),
            fall: rand(120, 230),
            rot: rand(-540, 540),
            w: rand(4, 7),
            h: rand(8, 13),
            color: CONFETTI[i % CONFETTI.length],
            duration: rand(1.6, 2.4),
            delay: rand(0.45, 0.65), // the confetti flies with the pop
          })),
    [party, confetti]
  );

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={!lit}
      aria-label={lit ? "Blow out the candles" : "Light the candles again"}
      onClick={demo ? undefined : toggle}
      onKeyDown={(e) => {
        if (demo || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        toggle();
      }}
      className="@container relative grid h-full w-full cursor-pointer place-items-center overflow-hidden outline-none"
    >
      <div className="absolute inset-x-0 top-[9%] text-center">
        <AnimatePresence mode="wait">
          {lit ? (
            <motion.p
              key="wish"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="font-mono text-[clamp(0.6rem,2.4cqw,0.85rem)] tracking-[0.4em] text-accent uppercase"
            >
              Make a wish
            </motion.p>
          ) : (
            <motion.h3
              key="hb"
              exit={{ opacity: 0 }}
              className="flex flex-wrap justify-center gap-x-[0.3em] text-[clamp(1.8rem,9cqw,4rem)] leading-none font-bold tracking-tighter text-paper"
            >
              {WORDS.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ y: "70%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 130,
                    damping: 16,
                    delay: 0.55 + i * 0.12,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h3>
          )}
        </AnimatePresence>
      </div>

      <div className="relative mt-[12%] aspect-square h-[68%]">
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id="bd-glow">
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
            className="fill-paper/30"
          />
          <rect
            x="30"
            y="122"
            width="140"
            height="46"
            rx="9"
            className="fill-none stroke-paper/50"
            strokeWidth="1.5"
          />
          <path
            d="M32 138 Q44 148 56 138 T80 138 T104 138 T128 138 T152 138 T168 138"
            className="fill-none stroke-paper/40"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="52" y="84" width="96" height="42" rx="8" className="fill-accent" />
          <rect
            x="60"
            y="92"
            width="80"
            height="3"
            rx="1.5"
            fill="#ffffff"
            opacity="0.25"
          />

          {xs.map((x, i) => (
            <rect
              key={`candle-${i}`}
              x={x - 2}
              y="58"
              width="4"
              height="26"
              rx="1.5"
              className="fill-paper"
            />
          ))}
          {xs.map((x, i) => (
            <Flame key={`flame-${i}`} x={x} lit={lit} index={i} flicker={flicker} />
          ))}

          {!lit &&
            party > 0 &&
            xs.flatMap((x, i) =>
              [0, 1].map((k) => (
                <motion.circle
                  key={`smoke-${party}-${i}-${k}`}
                  cx={x}
                  cy="54"
                  fill="currentColor"
                  className="text-paper"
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
              key={`${party}-${p.id}`}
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
      </div>

      {!demo && <SoundToggle />}
      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          {lit ? "Tap to blow out the candles" : "Tap to light them again"}
        </p>
      )}
    </div>
  );
}
