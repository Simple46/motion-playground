import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useDemoScroll } from "../useDemoScroll";

// keeps a value looping between min and max
const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function Row({ text, direction, factor, params, outline }) {
  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const sign = useRef(direction);

  useAnimationFrame((_, delta) => {
    const f = factor.get();
    let move = sign.current * params.current.base * (delta / 1000);

    // scrolling the other way flips the row
    if (f < 0) sign.current = -direction;
    else if (f > 0) sign.current = direction;

    move += sign.current * move * f;
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <span
            key={copy}
            className={`pr-[0.4em] ${
              outline
                ? "text-transparent [-webkit-text-stroke:2px_var(--color-paper)]"
                : "text-accent"
            }`}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function VelocityMarquee({
  sensitivity = 4,
  skew = 12,
  base = 4,
  demo = false,
}) {
  const scroller = useRef(null);

  const params = useRef({ sensitivity, skew, base });
  useEffect(() => {
    params.current = { sensitivity, skew, base };
  });

  const { scrollY } = useScroll({ container: scroller });
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });

  const factor = useTransform(smooth, (v) => (v / 1000) * params.current.sensitivity);
  const skewX = useTransform(smooth, (v) => {
    const t = Math.max(-1, Math.min(1, v / 1200));
    return -t * params.current.skew;
  });

  useDemoScroll(scroller, demo);

  return (
    <div className="relative h-full w-full">
      <div
        ref={scroller}
        className="no-scrollbar @container h-full w-full overflow-y-auto"
      >
        {/* a tall spacer gives us something to scroll; the panel stays pinned */}
        <div style={{ height: "400%" }}>
          <div
            className="sticky top-0 flex items-center justify-center overflow-hidden"
            style={{ height: "25%" }}
          >
            <motion.div
              style={{ skewX }}
              className="w-full space-y-[0.1em] text-[clamp(2.2rem,14cqw,8rem)] leading-none font-bold tracking-tighter uppercase"
            >
              <Row text="Scroll faster" direction={1} factor={factor} params={params} />
              <Row
                text="Feel the speed"
                direction={-1}
                factor={factor}
                params={params}
                outline
              />
            </motion.div>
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
