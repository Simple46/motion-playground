import { AnimatePresence, motion } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

// Paths start at the top of the circle and run clockwise
const CIRCLE = "M50 6 a44 44 0 1 1 0 88 a44 44 0 1 1 0 -88";
const CHECK = "M30 52 L44 66 L70 36";
const CROSS_A = "M36 36 L64 64";
const CROSS_B = "M64 36 L36 64";

const stroke = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

function Spinner() {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className="absolute inset-0 h-full w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, rotate: 360 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{
        opacity: { duration: 0.2 },
        rotate: { duration: 1, repeat: Infinity, ease: "linear" },
      }}
    >
      <circle
        cx="50"
        cy="50"
        r="44"
        strokeWidth="6"
        className="fill-none stroke-paper/10"
      />
      <motion.path
        d={CIRCLE}
        strokeWidth="6"
        {...stroke}
        style={{ pathLength: 0.28 }}
        className="stroke-accent"
      />
    </motion.svg>
  );
}

function Success() {
  const { tween } = useMotionTheme();
  const circleTime = tween.duration * 0.8;
  const checkTime = tween.duration * 0.55;

  return (
    <motion.div className="absolute inset-0" exit={{ opacity: 0 }}>
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <motion.circle
          cx="50"
          cy="50"
          r="44"
          className="fill-accent/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: circleTime * 0.6, duration: 0.3 }}
        />
        <motion.path
          d={CIRCLE}
          strokeWidth="6"
          {...stroke}
          className="stroke-accent"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: circleTime, ease: tween.ease }}
        />
        <motion.path
          d={CHECK}
          strokeWidth="7"
          {...stroke}
          className="stroke-accent"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: circleTime, duration: checkTime, ease: tween.ease }}
        />
      </svg>

      {/* ring that bursts outward once the tick lands */}
      <motion.span
        initial={{ scale: 1, opacity: 0.6 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{
          delay: circleTime + checkTime * 0.6,
          duration: 0.6,
          ease: "easeOut",
        }}
        className="absolute inset-0 rounded-full border-2 border-accent"
      />
    </motion.div>
  );
}

function Failure() {
  const { tween } = useMotionTheme();
  const circleTime = tween.duration * 0.8;
  const crossTime = tween.duration * 0.45;

  return (
    <motion.div
      className="absolute inset-0"
      animate={{ x: [0, -6, 6, -4, 4, 0] }}
      transition={{ delay: circleTime + crossTime, duration: 0.4 }}
      exit={{ opacity: 0 }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <motion.path
          d={CIRCLE}
          strokeWidth="6"
          {...stroke}
          className="stroke-red-400"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: circleTime, ease: tween.ease }}
        />
        {[CROSS_A, CROSS_B].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            strokeWidth="7"
            {...stroke}
            className="stroke-red-400"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              delay: circleTime + i * 0.08,
              duration: crossTime,
              ease: tween.ease,
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

// status: "loading" | "success" | "error"
export default function CheckLoader({ status = "loading", size = 96 }) {
  return (
    <div
      role="status"
      aria-label={
        status === "loading" ? "Loading" : status === "success" ? "Verified" : "Failed"
      }
      style={{ width: size, height: size }}
      className="relative"
    >
      <AnimatePresence mode="wait">
        {status === "loading" && <Spinner key="loading" />}
        {status === "success" && <Success key="success" />}
        {status === "error" && <Failure key="error" />}
      </AnimatePresence>
    </div>
  );
}
