/* eslint-disable react-refresh/only-export-components */
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";

const LIFETIME_MS = 2200;
const LOOKS = ["bg-accent", "bg-paper", "bg-accent/60", "bg-paper/60"];

function makeParticles(count) {
  return Array.from({ length: count }, () => {
    const angle = -Math.PI * (0.12 + Math.random() * 0.76); // fans out upward
    const speed = 180 + Math.random() * 240;
    const rise = Math.sin(angle) * speed; // negative = up

    return {
      dx: Math.cos(angle) * speed,
      peak: rise,
      fall: rise + 320 + Math.random() * 160,
      spin: (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 540),
      duration: 1.1 + Math.random() * 0.7,
      width: 6 + Math.random() * 6,
      height: 8 + Math.random() * 8,
      round: Math.random() < 0.3,
      look: LOOKS[Math.floor(Math.random() * LOOKS.length)],
    };
  });
}

/**
 * const { bursts, fire } = useConfetti();
 * <button onClick={(e) => fire(e.currentTarget)}>Celebrate</button>
 * <Confetti bursts={bursts} />
 */
export function useConfetti() {
  const [bursts, setBursts] = useState([]);

  const fire = useCallback((target, count = 32) => {
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const id = crypto.randomUUID();

    setBursts((all) => [
      ...all,
      {
        id,
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        particles: makeParticles(count),
      },
    ]);
    setTimeout(() => setBursts((all) => all.filter((b) => b.id !== id)), LIFETIME_MS);
  }, []);

  return { bursts, fire };
}

export function Confetti({ bursts }) {
  if (typeof document === "undefined") return null;

  return createPortal(
    bursts.map((burst) => (
      <div
        key={burst.id}
        style={{
          position: "fixed",
          left: burst.x,
          top: burst.y,
          zIndex: 120,
          pointerEvents: "none",
        }}
      >
        {burst.particles.map((p, i) => (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{
              x: p.dx,
              y: [0, p.peak, p.fall],
              rotate: p.spin,
              opacity: [1, 1, 0],
            }}
            transition={{
              x: { duration: p.duration, ease: "easeOut" },
              y: {
                duration: p.duration,
                times: [0, 0.35, 1],
                ease: ["easeOut", "easeIn"],
              },
              rotate: { duration: p.duration, ease: "linear" },
              opacity: { duration: p.duration, times: [0, 0.7, 1] },
            }}
            style={{
              position: "absolute",
              width: p.width,
              height: p.height,
              borderRadius: p.round ? 9999 : 2,
            }}
            className={p.look}
          />
        ))}
      </div>
    )),
    document.body
  );
}
