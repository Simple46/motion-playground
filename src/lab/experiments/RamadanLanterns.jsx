/* eslint-disable react-hooks/refs */
import { useMemo, useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";

const GOLD = "#ffc94d";
const rand = (min, max) => min + Math.random() * (max - min);

// chain length and width are in cqw, so everything scales with the stage
const LANTERNS = [
  { x: "24%", chain: 6, width: 12, period: 2.6, phase: 0 },
  { x: "50%", chain: 14, width: 14, period: 3.4, phase: 1.7 },
  { x: "76%", chain: 9, width: 12, period: 2.9, phase: 3.1 },
];

function Lantern({ cfg, params }) {
  const angle = useMotionValue(0);
  const body = useRef({ a: 0, v: 0 });

  useAnimationFrame((time, delta) => {
    const dt = Math.min(delta, 32) / 1000;
    const { wind, damping } = params.current;
    const s = body.current;

    const k = Math.pow((Math.PI * 2) / cfg.period, 2); // spring back to the middle
    const breeze = Math.sin((time / 1000) * 0.9 + cfg.phase) * wind * k * 6;
    const acceleration = -k * s.a - damping * 0.9 * s.v + breeze;

    s.v += acceleration * dt;
    s.a = Math.max(-35, Math.min(35, s.a + s.v * dt));
    angle.set(s.a);
  });

  const kick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const side = e.clientX > rect.left + rect.width / 2 ? -1 : 1; // push it away from where you tapped
    body.current.v += side * 80;
  };

  return (
    <div className="absolute top-0 -translate-x-1/2" style={{ left: cfg.x }}>
      <motion.div
        onPointerDown={kick}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") body.current.v += e.movementX * 0.6;
        }}
        style={{ rotate: angle, originX: 0.5, originY: 0 }}
        className="flex cursor-pointer flex-col items-center"
      >
        <div style={{ height: `${cfg.chain}cqw` }} className="w-px bg-paper/40" />

        <div style={{ width: `${cfg.width}cqw` }} className="relative">
          <motion.div
            aria-hidden
            animate={{ opacity: [0.5, 1, 0.65].map((o) => o * params.current.glow) }}
            transition={{
              duration: 2.4 + cfg.phase * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ background: `radial-gradient(circle, ${GOLD}66, transparent 65%)` }}
            className="pointer-events-none absolute -inset-[45%] rounded-full"
          />

          <svg
            viewBox="0 0 60 108"
            className="relative block w-full"
            aria-label="A hanging lantern"
          >
            <defs>
              <linearGradient id="rl-glass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={GOLD} stopOpacity="0.6" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle
              cx="30"
              cy="4"
              r="3"
              className="fill-none stroke-paper/60"
              strokeWidth="1.5"
            />
            <path
              d="M16 38 Q30 8 44 38 Z"
              className="fill-paper/10 stroke-paper/60"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect
              x="14"
              y="38"
              width="32"
              height="5"
              rx="1.5"
              className="fill-paper/25 stroke-paper/60"
              strokeWidth="1.5"
            />
            <path
              d="M17 43 H43 L46 88 H14 Z"
              fill="url(#rl-glass)"
              className="stroke-paper/60"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M30 43 V88" className="stroke-paper/30" strokeWidth="1" />
            <ellipse cx="30" cy="66" rx="5" ry="9" fill="#fff6d6" opacity="0.85" />
            <path
              d="M14 88 H46 L41 98 H19 Z"
              className="fill-paper/25 stroke-paper/60"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M30 98 V103" className="stroke-paper/60" strokeWidth="1.5" />
            <circle cx="30" cy="106" r="2" fill={GOLD} />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

export default function RamadanLanterns({
  wind = 0.7,
  damping = 0.5,
  glow = 0.8,
  stars = 22,
  demo = false,
}) {
  const params = useRef({ wind, damping, glow });
  params.current = { wind, damping, glow };

  const field = useMemo(
    () =>
      Array.from({ length: stars }, () => ({
        x: rand(2, 98),
        y: rand(2, 68),
        size: rand(1.5, 3),
        duration: rand(2, 5),
        delay: rand(0, 4),
      })),
    [stars]
  );

  return (
    <div className="@container relative h-full w-full overflow-hidden">
      {field.map((star, i) => (
        <motion.span
          key={i}
          aria-hidden
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          className="absolute rounded-full bg-paper"
        />
      ))}

      <svg
        viewBox="0 0 100 100"
        aria-hidden
        className="absolute top-[7%] right-[5%] w-[10cqw]"
      >
        <defs>
          <mask id="rl-moon">
            <rect width="100" height="100" fill="white" />
            <circle cx="68" cy="38" r="34" fill="black" />
          </mask>
        </defs>
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="46" cy="52" r="36" mask="url(#rl-moon)" fill={GOLD} />
        </motion.g>
      </svg>

      {LANTERNS.map((cfg) => (
        <Lantern key={cfg.x} cfg={cfg} params={params} />
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-[11%] text-center">
        <motion.p
          dir="rtl"
          lang="ar"
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(1.6rem,8cqw,3.6rem)] leading-tight font-bold text-paper"
        >
          رمضان كريم
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="mt-1 font-mono text-[clamp(0.55rem,2cqw,0.8rem)] tracking-[0.4em] text-accent uppercase"
        >
          Ramadan Kareem
        </motion.p>
      </div>

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-3 text-center">
          Tap or brush the lanterns
        </p>
      )}
    </div>
  );
}
