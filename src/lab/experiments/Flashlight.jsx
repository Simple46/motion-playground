import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";

function Scene({ dim }) {
  return (
    <div
      className={`absolute inset-0 grid place-items-center p-6 text-center ${
        dim ? "opacity-[0.15]" : ""
      }`}
    >
      <div className="absolute -top-[10%] -left-[6%] aspect-square h-[55%] rounded-full bg-accent" />
      <div className="absolute right-[8%] bottom-[8%] aspect-square h-[34%] rotate-12 rounded-3xl border-4 border-paper" />
      <div className="relative">
        <p
          className={`font-mono text-[clamp(0.6rem,2.2cqw,0.8rem)] tracking-[0.3em] uppercase ${
            dim ? "text-paper" : "text-accent"
          }`}
        >
          {dim ? "Hidden message" : "Found you"}
        </p>
        <h3 className="mt-3 text-[clamp(1.6rem,9cqw,5rem)] leading-none font-bold tracking-tighter text-paper">
          {dim ? "Move to reveal" : "You found it."}
        </h3>
      </div>
    </div>
  );
}

export default function Flashlight({
  radius = 150,
  lag = 200,
  glow = true,
  demo = false,
}) {
  const stage = useRef(null);
  const touched = useRef(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${x}px ${y}px, black 35%, transparent 100%)`;

  // until someone touches it, the light wanders on its own
  useEffect(() => {
    const el = stage.current;
    x.set(el.offsetWidth / 2);
    y.set(el.offsetHeight / 2);
    if (reduced) return undefined;

    let frame;
    const start = performance.now();

    const loop = (now) => {
      if (!touched.current) {
        const t = (now - start) / 1000;
        const targetX = el.offsetWidth * (0.5 + 0.32 * Math.sin(t * 0.9));
        const targetY = el.offsetHeight * (0.5 + 0.28 * Math.sin(t * 1.3 + 1));
        x.set(x.get() + (targetX - x.get()) * 0.08);
        y.set(y.get() + (targetY - y.get()) * 0.08);
      }
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [reduced, x, y]);

  const handleMove = (e) => {
    if (demo) return;
    touched.current = true;

    const rect = stage.current.getBoundingClientRect();
    const spring = { type: "spring", stiffness: lag, damping: 28 };
    animate(x, e.clientX - rect.left, spring);
    animate(y, e.clientY - rect.top, spring);
  };

  return (
    <div
      ref={stage}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        touched.current = false;
      }}
      className="@container relative h-full w-full cursor-none touch-none overflow-hidden bg-ink"
    >
      <Scene dim />

      <motion.div
        aria-hidden
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        className="absolute inset-0 bg-ink"
      >
        <Scene />
      </motion.div>

      {glow && (
        <motion.div
          aria-hidden
          style={{
            x,
            y,
            width: radius * 1.6,
            height: radius * 1.6,
            marginLeft: -radius * 0.8,
            marginTop: -radius * 0.8,
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 25%, transparent), transparent 70%)",
          }}
          className="pointer-events-none absolute top-0 left-0 rounded-full"
        />
      )}
    </div>
  );
}
