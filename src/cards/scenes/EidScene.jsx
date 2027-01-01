import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Stars from "../Stars";
import { tone } from "../../arcade/sound";
import { speak, stopSpeaking } from "../../lab/celebrationSound";

const GOLD = "#ffc94d";
const CHIMES = [523, 659, 784, 1047];
const LANTERNS = [
  { x: "10%", chain: 8, width: 13 },
  { x: "25%", chain: 17, width: 10 },
  { x: "75%", chain: 7, width: 10 },
  { x: "90%", chain: 15, width: 13 },
];

function Lantern({ cfg, lit, index }) {
  return (
    <div className="absolute top-0 -translate-x-1/2" style={{ left: cfg.x }}>
      <motion.div
        animate={{ rotate: [-3, 3] }}
        transition={{
          duration: 3 + index * 0.6,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        style={{ originX: 0.5, originY: 0 }}
        className="flex flex-col items-center"
      >
        <div style={{ height: `${cfg.chain}cqw` }} className="w-px bg-white/40" />
        <div style={{ width: `${cfg.width}cqw` }} className="relative">
          <motion.div
            aria-hidden
            animate={{ opacity: lit ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            style={{ background: `radial-gradient(circle, ${GOLD}77, transparent 65%)` }}
            className="absolute -inset-[45%] rounded-full"
          />
          <svg viewBox="0 0 60 108" className="relative block w-full" aria-hidden>
            <defs>
              <linearGradient id="eid-glass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={GOLD} stopOpacity="0.6" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle
              cx="30"
              cy="4"
              r="3"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <path
              d="M16 38 Q30 8 44 38 Z"
              fill="#fff"
              fillOpacity="0.1"
              stroke="#fff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect
              x="14"
              y="38"
              width="32"
              height="5"
              rx="1.5"
              fill="#fff"
              fillOpacity="0.25"
              stroke="#fff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <path
              d="M17 43 H43 L46 88 H14 Z"
              fill="url(#eid-glass)"
              stroke="#fff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M30 43 V88" stroke="#fff" strokeOpacity="0.3" strokeWidth="1" />
            <ellipse
              cx="30"
              cy="66"
              rx="5"
              ry="9"
              fill="#fff6d6"
              opacity={lit ? 0.85 : 0.1}
            />
            <path
              d="M14 88 H46 L41 98 H19 Z"
              fill="#fff"
              fillOpacity="0.25"
              stroke="#fff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="30" cy="106" r="2" fill={GOLD} />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

export default function EidScene({ card, phase, quiet, greeting, onDone }) {
  const [lit, setLit] = useState(0);
  const [text, setText] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    const pending = timers.current;
    const later = (fn, ms) => pending.push(setTimeout(fn, ms));

    LANTERNS.forEach((_, i) =>
      later(
        () => {
          setLit(i + 1);
          if (!quiet) tone(CHIMES[i], 500, "sine", 0.12);
        },
        500 + i * 450
      )
    );

    later(() => setText(true), 2000);
    if (card.voice && !quiet) later(() => speak(greeting), 2600);
    later(onDone, 4000);

    return () => {
      pending.forEach(clearTimeout);
      stopSpeaking();
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <Stars count={28} />

      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ filter: `drop-shadow(0 0 24px ${GOLD}88)` }}
        className="absolute top-[10%] left-1/2 w-[26cqw] max-w-[9rem] -translate-x-1/2"
      >
        <defs>
          <mask id="eid-moon">
            <rect width="100" height="100" fill="white" />
            <circle cx="68" cy="38" r="34" fill="black" />
          </mask>
        </defs>
        <circle cx="46" cy="52" r="36" mask="url(#eid-moon)" fill={GOLD} />
      </motion.svg>

      {LANTERNS.map((cfg, i) => (
        <Lantern key={cfg.x} cfg={cfg} lit={lit > i} index={i} />
      ))}

      <div className="pointer-events-none absolute inset-x-0 top-[52%] text-center">
        <motion.p
          dir="rtl"
          lang="ar"
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{
            opacity: text && phase === "ritual" ? 1 : 0,
            y: text ? 0 : 12,
            filter: text ? "blur(0px)" : "blur(8px)",
          }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(2.4rem,15cqw,5.5rem)] leading-tight font-bold text-white"
        >
          عيد مبارك
        </motion.p>
        <motion.p
          animate={{ opacity: text && phase === "ritual" ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ color: GOLD }}
          className="mt-1 font-mono text-[clamp(0.65rem,2.4cqw,0.85rem)] tracking-[0.4em] uppercase"
        >
          Eid Mubarak
        </motion.p>
      </div>
    </div>
  );
}
