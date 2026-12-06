import { motion, useMotionTemplate, useMotionValue } from "motion/react";

const OFFSCREEN = -400;

export default function SpotlightCard({ children, className = "" }) {
  const mouseX = useMotionValue(OFFSCREEN);
  const mouseY = useMotionValue(OFFSCREEN);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };
  const handleLeave = () => {
    mouseX.set(OFFSCREEN);
    mouseY.set(OFFSCREEN);
  };

  const edge = useMotionTemplate`radial-gradient(180px circle at ${mouseX}px ${mouseY}px, var(--color-accent), transparent 70%)`;
  const glow = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, color-mix(in srgb, var(--color-accent) 20%, transparent), transparent 70%)`;

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ backgroundImage: edge }}
      className="rounded-3xl bg-paper/10 p-px"
    >
      <div
        className={`relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-ink ${className}`}
      >
        <motion.div
          aria-hidden
          style={{ backgroundImage: glow }}
          className="pointer-events-none absolute inset-0"
        />
        <div className="relative">{children}</div>
      </div>
    </motion.div>
  );
}
