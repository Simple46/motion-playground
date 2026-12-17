import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap";
const LINES = ["COME", "CLOSER"];

let fontRequested = false;

// a variable font is what allows any weight between 100 and 900
function ensureFont() {
  if (fontRequested || typeof document === "undefined") return;
  fontRequested = true;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = FONT_URL;
  document.head.appendChild(link);
}

function Letter({ char, px, py, params }) {
  const ref = useRef(null);

  const distance = useTransform([px, py], ([x, y]) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return Infinity;
    return Math.hypot(x - (rect.left + rect.width / 2), y - (rect.top + rect.height / 2));
  });

  // 1 right under the cursor, 0 beyond the reach
  const closeness = useTransform(distance, (d) => {
    const t = Math.max(0, 1 - d / params.current.range);
    return t * t;
  });
  const smooth = useSpring(closeness, { stiffness: 220, damping: 24 });

  const fontVariationSettings = useTransform(smooth, (t) => {
    const { minWeight, maxWeight } = params.current;
    return `"wght" ${Math.round(minWeight + (maxWeight - minWeight) * t)}`;
  });
  const scale = useTransform(smooth, (t) => 1 + (params.current.grow ? 0.25 * t : 0));

  return (
    <motion.span
      ref={ref}
      style={{ fontVariationSettings, scale }}
      className="inline-block w-[0.78em] text-center"
    >
      {char}
    </motion.span>
  );
}

export default function ProximityText({
  range = 200,
  minWeight = 200,
  maxWeight = 900,
  grow = true,
  demo = false,
}) {
  const stage = useRef(null);
  const px = useMotionValue(Infinity);
  const py = useMotionValue(Infinity);

  const params = useRef({ range, minWeight, maxWeight, grow });
  useEffect(() => {
    params.current = { range, minWeight, maxWeight, grow };
  });

  useEffect(() => {
    ensureFont();
  }, []);

  // demo mode: a pretend cursor sweeps across the middle
  useEffect(() => {
    if (!demo) return undefined;

    const rect = stage.current.getBoundingClientRect();
    py.set(rect.top + rect.height / 2);
    const sweep = animate(
      px,
      [
        rect.left + rect.width * 0.1,
        rect.left + rect.width * 0.9,
        rect.left + rect.width * 0.1,
      ],
      { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
    );

    return () => {
      sweep.stop();
      px.set(Infinity);
      py.set(Infinity);
    };
  }, [demo, px, py]);

  return (
    <div
      ref={stage}
      onPointerMove={(e) => {
        if (demo) return;
        px.set(e.clientX);
        py.set(e.clientY);
      }}
      onPointerLeave={() => {
        if (demo) return;
        px.set(Infinity);
        py.set(Infinity);
      }}
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
      className="@container relative grid h-full w-full touch-none place-items-center overflow-hidden"
    >
      <p
        aria-label={LINES.join(" ")}
        className="text-center text-[clamp(1.6rem,11cqw,6rem)] leading-[1.05] tracking-tight text-paper select-none"
      >
        {LINES.map((line) => (
          <span key={line} aria-hidden className="block">
            {line.split("").map((char, i) => (
              <Letter key={`${line}-${i}`} char={char} px={px} py={py} params={params} />
            ))}
          </span>
        ))}
      </p>

      {!demo && (
        <p className="label absolute inset-x-0 bottom-4 text-center">
          Move your cursor close
        </p>
      )}
    </div>
  );
}
