import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const TINT = "color-mix(in srgb, var(--color-paper) 14%, transparent)";
const STREAK =
  "linear-gradient(115deg, transparent 30%, color-mix(in srgb, var(--color-paper) 22%, transparent) 42%, transparent 54%)";
const CRACK_SECONDS = 0.45;

const rand = (min, max) => min + Math.random() * (max - min);

// Builds a web of shards around the impact: spokes crossed by rings, with shared jittered corners
function makeGlass(w, h, x0, y0, spokes) {
  const reach = Math.hypot(Math.max(x0, w - x0), Math.max(y0, h - y0)) * 1.15;

  const radii = [];
  for (let r = 26; r < reach; r *= 1.65) radii.push(r);
  radii.push(reach * 1.2);

  const angles = Array.from(
    { length: spokes },
    (_, j) => ((j + rand(-0.3, 0.3)) / spokes) * Math.PI * 2
  );

  const grid = radii.map((r) =>
    angles.map((a) => {
      const rr = r * rand(0.88, 1.12);
      return { x: x0 + Math.cos(a) * rr, y: y0 + Math.sin(a) * rr };
    })
  );

  const centre = { x: x0, y: y0 };
  const cells = [];
  for (let j = 0; j < spokes; j += 1) {
    const k = (j + 1) % spokes;
    cells.push([centre, grid[0][j], grid[0][k]]);
    for (let i = 0; i < radii.length - 1; i += 1) {
      cells.push([grid[i][j], grid[i][k], grid[i + 1][k], grid[i + 1][j]]);
    }
  }

  const shards = cells.map((points) => {
    const cx = points.reduce((sum, p) => sum + p.x, 0) / points.length;
    const cy = points.reduce((sum, p) => sum + p.y, 0) / points.length;
    const dist = Math.hypot(cx - x0, cy - y0) || 1;

    return {
      clipPath: `polygon(${points.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(", ")})`,
      cx,
      cy,
      near: Math.min(1, dist / reach), // 0 at the impact, 1 far away
      push: [(cx - x0) / dist, (cy - y0) / dist],
      speed: rand(0.8, 1.25),
      spin: rand(-1, 1),
      tumbleX: rand(-1, 1),
      tumbleY: rand(-1, 1),
      lightAngle: rand(0, 360),
      light: rand(0.03, 0.22),
    };
  });

  // the cracks follow the same edges the shards will break along
  const last = Math.min(radii.length - 2, 5);
  const line = (pts) =>
    pts.map((p, n) => `${n ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const cracks = [];

  for (let j = 0; j < spokes; j += 1) {
    const pts = [centre, ...grid.slice(0, last + 1).map((ring) => ring[j])];
    cracks.push({ d: line(pts), delay: j * 0.008 });
  }
  for (let i = 0; i <= Math.min(3, last); i += 1) {
    cracks.push({ d: `${line(grid[i])} Z`, delay: 0.12 + i * 0.07 });
  }

  return { shards, cracks };
}

function Scene() {
  return (
    <div className="@container absolute inset-0 grid place-items-center overflow-hidden bg-ink p-6 text-center">
      <div className="absolute -top-[15%] -right-[8%] aspect-square h-[70%] rounded-full bg-accent" />
      <div className="absolute bottom-[8%] left-[6%] aspect-square h-[28%] rotate-12 rounded-3xl border-4 border-paper" />
      <div className="relative">
        <p className="font-mono text-[clamp(0.6rem,2.2cqw,0.8rem)] tracking-[0.3em] text-accent uppercase">
          Behind the glass
        </p>
        <h3 className="mt-3 text-[clamp(1.8rem,10cqw,5rem)] leading-none font-bold tracking-tighter text-paper">
          Hello there.
        </h3>
      </div>
    </div>
  );
}

// children: whatever should be hidden behind the glass
export default function GlassShatter({
  density = 14,
  gravity = 1400,
  spread = 120,
  pause = 0.2,
  children,
  demo = false,
}) {
  const stage = useRef(null);
  const timers = useRef([]);
  const breakRef = useRef(() => {});
  const [phase, setPhase] = useState("intact"); // intact | cracking | falling | broken
  const [glass, setGlass] = useState(null);
  const [mends, setMends] = useState(0);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const handleBreak = (clientX, clientY) => {
    if (phase === "broken") {
      setPhase("intact");
      setMends((m) => m + 1);
      return;
    }
    if (phase !== "intact") return;

    const rect = stage.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const fall = rect.height * 1.25;
    const fallTime = Math.sqrt((2 * fall) / gravity);

    setGlass({
      ...makeGlass(rect.width, rect.height, x, y, density),
      w: rect.width,
      h: rect.height,
      x,
      y,
      fall,
      fallTime,
    });
    setPhase("cracking");

    later(() => setPhase("falling"), (CRACK_SECONDS + pause) * 1000);
    later(
      () => setPhase("broken"),
      (CRACK_SECONDS + pause + 0.55 + fallTime * 1.3 + 0.2) * 1000
    );
  };

  useEffect(() => {
    breakRef.current = handleBreak;
  });

  // demo mode: break it, then mend it, over and over
  useEffect(() => {
    if (!demo) return undefined;

    const id = setInterval(() => {
      const rect = stage.current.getBoundingClientRect();
      breakRef.current(
        rect.left + rect.width * rand(0.25, 0.75),
        rect.top + rect.height * rand(0.25, 0.75)
      );
    }, 2800);

    return () => clearInterval(id);
  }, [demo]);

  const showPane = phase === "intact" || phase === "cracking";

  return (
    <div
      ref={stage}
      role="button"
      tabIndex={0}
      aria-label={phase === "broken" ? "Mend the glass" : "Break the glass"}
      onClick={demo ? undefined : (e) => handleBreak(e.clientX, e.clientY)}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        const rect = stage.current.getBoundingClientRect();
        handleBreak(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }}
      style={{ perspective: 900 }}
      className="relative h-full w-full cursor-crosshair overflow-hidden outline-none"
    >
      {children ?? <Scene />}

      {showPane && (
        <motion.div
          key={`pane-${mends}`}
          initial={{ opacity: mends ? 0 : 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={{ backgroundColor: TINT, backgroundImage: STREAK }}
          className="pointer-events-none absolute inset-0 border border-paper/30"
        />
      )}

      {phase === "cracking" && glass && (
        <>
          <motion.div
            aria-hidden
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              left: glass.x - 70,
              top: glass.y - 70,
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--color-paper) 70%, transparent), transparent 65%)",
            }}
            className="pointer-events-none absolute h-[140px] w-[140px] rounded-full"
          />
          <svg
            aria-hidden
            viewBox={`0 0 ${glass.w} ${glass.h}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {glass.cracks.map((crack, i) => (
              <motion.path
                key={i}
                d={crack.d}
                fill="none"
                strokeWidth="1.2"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25, delay: crack.delay, ease: "easeOut" }}
                className="stroke-paper/70"
              />
            ))}
          </svg>
        </>
      )}

      {phase === "falling" &&
        glass &&
        glass.shards.map((s, i) => {
          const delay = s.near * 0.45; // pieces near the impact let go first
          const duration = glass.fallTime / s.speed;

          return (
            <motion.div
              key={i}
              aria-hidden
              initial={{ x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, opacity: 1 }}
              animate={{
                x: s.push[0] * spread * s.speed,
                y: glass.fall,
                rotate: s.spin * 220,
                rotateX: s.tumbleX * 140,
                rotateY: s.tumbleY * 140,
                opacity: [1, 1, 0],
              }}
              transition={{
                x: { duration, delay, ease: "easeOut" },
                y: { duration, delay, ease: (t) => t * t }, // gravity: distance grows with time squared
                rotate: { duration, delay, ease: "linear" },
                rotateX: { duration, delay, ease: "linear" },
                rotateY: { duration, delay, ease: "linear" },
                opacity: { duration, delay, times: [0, 0.7, 1] },
              }}
              style={{
                clipPath: s.clipPath,
                transformOrigin: `${s.cx}px ${s.cy}px`,
                backgroundColor: TINT,
                backgroundImage: `${STREAK}, linear-gradient(${s.lightAngle}deg, rgba(255,255,255,${s.light}), transparent 70%)`,
              }}
              className="pointer-events-none absolute inset-0"
            />
          );
        })}

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          {phase === "broken" ? "Click to mend" : "Click the glass"}
        </p>
      )}
    </div>
  );
}
