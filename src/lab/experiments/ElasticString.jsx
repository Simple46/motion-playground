import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";

const HANDLE = 36;

export default function ElasticString({
  length = 320,
  stiffness = 160,
  damping = 6,
  demo = false,
}) {
  const stage = useRef(null);

  // the two ends and the middle (control) point of the curve
  const ax = useMotionValue(0);
  const ay = useMotionValue(0);
  const bx = useMotionValue(0);
  const by = useMotionValue(0);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const thickness = useMotionValue(6);

  const speed = useRef({ x: 0, y: 0 });
  const params = useRef({ length, stiffness, damping });
  useEffect(() => {
    params.current = { length, stiffness, damping };
  });

  // place the ends
  useEffect(() => {
    const w = stage.current.offsetWidth;
    const h = stage.current.offsetHeight;
    ax.set(w * 0.2);
    ay.set(h * 0.35);
    bx.set(w * 0.8);
    by.set(h * 0.35);
    cx.set(w * 0.5);
    cy.set(h * 0.35);
  }, [ax, ay, bx, by, cx, cy]);

  useAnimationFrame((time, delta) => {
    const dt = Math.min(delta, 32) / 1000;
    const { length: len, stiffness: k, damping: c } = params.current;

    if (demo) {
      const w = stage.current.offsetWidth;
      const h = stage.current.offsetHeight;
      bx.set(w * (0.62 + 0.2 * Math.sin(time * 0.0013)));
      by.set(h * (0.4 + 0.22 * Math.sin(time * 0.0021 + 1)));
    }

    const x1 = ax.get();
    const y1 = ay.get();
    const x2 = bx.get();
    const y2 = by.get();
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const slack = Math.max(0, len - dist);

    // where the middle of the rope wants to be: halfway, hanging lower the more slack there is
    const targetX = (x1 + x2) / 2;
    const targetY = (y1 + y2) / 2 + 2 * Math.sqrt(0.375 * (dist + 60) * slack);

    // a spring pulls the middle towards that target (mass 1)
    const v = speed.current;
    v.x += ((targetX - cx.get()) * k - v.x * c) * dt;
    v.y += ((targetY - cy.get()) * k - v.y * c) * dt;
    cx.set(cx.get() + v.x * dt);
    cy.set(cy.get() + v.y * dt);

    // overstretching makes it thinner
    thickness.set(dist > len ? Math.max(2, 6 - (dist - len) * 0.05) : 6);
  });

  const path = useMotionTemplate`M ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`;

  const handles = [
    { x: ax, y: ay, label: "Left end" },
    { x: bx, y: by, label: "Right end" },
  ];

  return (
    <div ref={stage} className="relative h-full w-full overflow-hidden">
      <svg aria-hidden className="absolute inset-0 h-full w-full">
        <motion.path
          d={path}
          fill="none"
          strokeLinecap="round"
          style={{ strokeWidth: thickness }}
          className="stroke-accent"
        />
      </svg>

      {handles.map(({ x, y, label }) => (
        <motion.div
          key={label}
          role="button"
          tabIndex={0}
          aria-label={`${label} of the string`}
          drag={!demo}
          dragConstraints={stage}
          dragElastic={0}
          dragMomentum={false}
          style={{
            x,
            y,
            width: HANDLE,
            height: HANDLE,
            marginLeft: -HANDLE / 2,
            marginTop: -HANDLE / 2,
          }}
          className="absolute top-0 left-0 cursor-grab touch-none rounded-full border-2 border-accent bg-ink active:cursor-grabbing"
        >
          <span className="absolute inset-[9px] rounded-full bg-accent" />
        </motion.div>
      ))}

      {!demo && (
        <p className="label absolute inset-x-0 bottom-4 text-center">Drag the ends</p>
      )}
    </div>
  );
}
