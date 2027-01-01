import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function AuroraGlow({
  blur = 70,
  drift = 14,
  intensity = 0.7,
  demo = false,
}) {
  const stage = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const followX = useSpring(x, { stiffness: 50, damping: 18 });
  const followY = useSpring(y, { stiffness: 50, damping: 18 });

  const move = (e) => {
    const rect = stage.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  // each blob drifts on its own loop, and the loops are different lengths, so it never repeats exactly
  const drifting = (values, length, delay = 0) => ({
    animate: values,
    transition: { duration: drift * length, repeat: Infinity, ease: "easeInOut", delay },
  });

  return (
    <div
      ref={stage}
      onPointerMove={demo ? undefined : move}
      className="@container relative h-full w-full overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ filter: `blur(${blur}px)`, opacity: intensity }}
      >
        <motion.div
          style={{ x: followX, y: followY, background: "var(--color-accent)" }}
          className="absolute top-1/2 left-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        />
        <motion.div
          {...drifting(
            {
              x: ["-10%", "18%", "-6%", "-10%"],
              y: ["0%", "-14%", "12%", "0%"],
              scale: [1, 1.25, 0.9, 1],
            },
            1
          )}
          style={{ background: "#f5c451" }}
          className="absolute top-[8%] left-[6%] h-[48%] w-[48%] rounded-full"
        />
        <motion.div
          {...drifting(
            {
              x: ["0%", "-20%", "10%", "0%"],
              y: ["0%", "10%", "-16%", "0%"],
              scale: [1, 0.85, 1.2, 1],
            },
            1.3,
            2
          )}
          style={{ background: "color-mix(in srgb, var(--color-accent) 35%, #7c3aed)" }}
          className="absolute right-[4%] bottom-[6%] h-[54%] w-[54%] rounded-full"
        />
        <motion.div
          {...drifting(
            {
              x: ["0%", "24%", "-12%", "0%"],
              y: ["0%", "-10%", "8%", "0%"],
              scale: [1, 1.15, 0.9, 1],
            },
            0.8,
            1
          )}
          style={{
            background: "color-mix(in srgb, var(--color-paper) 70%, var(--color-accent))",
          }}
          className="absolute top-[4%] right-[18%] h-[30%] w-[30%] rounded-full"
        />
      </div>

      <div className="pointer-events-none relative grid h-full place-items-center">
        <p className="text-[clamp(2rem,11cqw,5rem)] font-bold tracking-tighter text-paper">
          Aurora
        </p>
      </div>

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Move your pointer
        </p>
      )}
    </div>
  );
}
