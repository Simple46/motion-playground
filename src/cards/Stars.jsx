import { useMemo } from "react";
import { motion } from "motion/react";

const rand = (min, max) => min + Math.random() * (max - min);

export default function Stars({ count = 24 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: rand(2, 98),
        y: rand(2, 70),
        size: rand(1.5, 3),
        duration: rand(2, 5),
        delay: rand(0, 4),
      })),
    [count]
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          className="absolute rounded-full bg-white"
        />
      ))}
    </div>
  );
}
