import { useRef } from "react";
import { motion, transform, useScroll, useTransform } from "motion/react";
import { useDemoScroll } from "../useDemoScroll";

const RINGS = 5;
const TITLES = [
  "Enter",
  "Descend",
  "Drift",
  "Accelerate",
  "Pierce",
  "Arrive",
  "Emerge",
  "Beyond",
];
const TONES = [
  "border-accent/50 bg-accent/15 text-paper",
  "border-paper/30 bg-paper/10 text-paper",
  "border-accent bg-accent text-ink",
];

function Ring({ index, progress }) {
  // each ring loops from small to large as you scroll, which makes the tunnel feel endless
  const phase = (v) => (v * 3 + index / RINGS) % 1;
  const scale = useTransform(progress, (v) => 0.2 + phase(v) * 3.2);
  const opacity = useTransform(progress, (v) => 0.5 * (1 - phase(v)));

  return (
    <motion.div
      aria-hidden
      style={{ scale, opacity }}
      className="absolute top-1/2 left-1/2 aspect-square h-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
    />
  );
}

function Panel({ index, count, progress, depth, spin }) {
  const last = count - 1;
  const at = (offset) => (index + offset) / last;
  const tilt = index % 2 ? spin : -spin;

  const scale = useTransform(progress, (v) =>
    transform(
      v,
      [at(-2), at(-1), at(0), at(0.8), at(1)],
      [0.15, 0.5, 1, depth * 0.75, depth]
    )
  );
  const opacity = useTransform(progress, (v) =>
    transform(v, [at(-2), at(-1), at(0), at(0.8), at(1)], [0, 0.5, 1, 1, 0])
  );
  const rotate = useTransform(progress, (v) =>
    transform(v, [at(-2), at(0), at(1)], [tilt, 0, -tilt])
  );

  return (
    <motion.div
      aria-hidden
      style={{ scale, opacity, rotate, zIndex: count - index }}
      className="pointer-events-none absolute inset-0 grid place-items-center"
    >
      <div
        className={`grid aspect-[4/3] w-[42%] place-items-center rounded-3xl border p-4 text-center ${
          TONES[index % TONES.length]
        }`}
      >
        <div>
          <p className="font-mono text-xs opacity-60">0{index + 1}</p>
          <h3 className="text-[clamp(1.2rem,7cqw,3rem)] leading-none font-bold tracking-tight">
            {TITLES[index]}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

export default function TunnelScroll({ panels = 6, depth = 3, spin = 8, demo = false }) {
  const scroller = useRef(null);
  const { scrollYProgress } = useScroll({ container: scroller });

  useDemoScroll(scroller, demo);

  return (
    <div className="relative h-full w-full">
      <div
        ref={scroller}
        className="no-scrollbar @container h-full w-full overflow-y-auto"
      >
        <div style={{ height: `${(panels + 1) * 100}%` }}>
          <div
            className="sticky top-0 overflow-hidden"
            style={{ height: `${100 / (panels + 1)}%` }}
          >
            {Array.from({ length: RINGS }).map((_, i) => (
              <Ring key={i} index={i} progress={scrollYProgress} />
            ))}
            {Array.from({ length: panels }).map((_, i) => (
              <Panel
                key={i}
                index={i}
                count={panels}
                progress={scrollYProgress}
                depth={depth}
                spin={spin}
              />
            ))}
          </div>
        </div>
      </div>

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Scroll inside this box
        </p>
      )}
    </div>
  );
}
