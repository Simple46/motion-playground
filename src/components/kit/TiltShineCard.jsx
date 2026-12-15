import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const MAX_TILT = 14; // degrees

// Wrap pieces of the card in <Depth z={...}>. Closer pieces move more.
export function Depth({ z = 40, className = "", children }) {
  return (
    <div style={{ transform: `translateZ(${z}px)` }} className={className}>
      {children}
    </div>
  );
}

export default function TiltShineCard({ children, className = "" }) {
  const { config } = useMotionTheme();

  // pointer position inside the card, 0 to 1
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useSpring(0, { stiffness: 200, damping: 30 });

  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), config);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), config);

  const shineX = useTransform(px, (v) => v * 100);
  const shineY = useTransform(py, (v) => v * 100);
  const shine = useMotionTemplate`radial-gradient(circle at ${shineX}% ${shineY}%, color-mix(in srgb, var(--color-paper) 35%, transparent), transparent 55%)`;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
    hover.set(0);
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        onPointerMove={handleMove}
        onPointerEnter={() => hover.set(1)}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative rounded-3xl border border-paper/15 bg-paper/[0.04] ${className}`}
      >
        {children}

        <motion.div
          aria-hidden
          style={{ backgroundImage: shine, opacity: hover, translateZ: 80 }}
          className="pointer-events-none absolute inset-0 rounded-3xl"
        />
      </motion.div>
    </div>
  );
}
