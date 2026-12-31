import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const TONES = [
  "var(--color-accent)",
  "var(--color-paper)",
  "#ffc94d",
  "color-mix(in srgb, var(--color-accent) 35%, var(--color-paper))",
];
const rand = (min, max) => min + Math.random() * (max - min);

let balloonCount = 0;

export default function BalloonLift({
  rate = 0.9,
  rise = 7,
  size = 64,
  wobble = 10,
  demo = false,
}) {
  const stage = useRef(null);
  const nodes = useRef(new Map());
  const timers = useRef([]);
  const listRef = useRef([]);
  const popRef = useRef(() => {});
  const latest = useRef({ rise, size, wobble });
  const [balloons, setBalloons] = useState([]);
  const [pops, setPops] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    latest.current = { rise, size, wobble };
  });

  useEffect(() => {
    listRef.current = balloons;
  }, [balloons]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  // `from` is the starting height as a percentage, so the first balloons are already on screen
  const spawn = (from = -25) => {
    balloonCount += 1;
    const id = balloonCount;
    const p = latest.current;

    setBalloons((all) => [
      ...all.slice(-15),
      {
        id,
        from,
        x: rand(6, 88),
        size: p.size * rand(0.8, 1.2),
        amp: p.wobble,
        sway: rand(2.2, 3.6),
        dur: p.rise * rand(0.85, 1.2) * ((120 - from) / 145),
        tone: TONES[id % TONES.length],
      },
    ]);
  };

  const pop = (id) => {
    const node = nodes.current.get(id);
    const host = stage.current;
    const balloon = listRef.current.find((b) => b.id === id);
    if (!node || !host || !balloon) return;

    const r = node.getBoundingClientRect();
    const s = host.getBoundingClientRect();
    const key = `${id}-${Date.now()}`;

    setPops((all) => [
      ...all.slice(-9),
      {
        key,
        x: r.left + r.width / 2 - s.left,
        y: r.top + r.height / 2 - s.top,
        color: balloon.tone,
        radius: r.width / 2,
      },
    ]);
    setBalloons((all) => all.filter((b) => b.id !== id));
    setScore((n) => n + 1);
    timers.current.push(
      setTimeout(() => setPops((all) => all.filter((p) => p.key !== key)), 800)
    );
  };

  useEffect(() => {
    popRef.current = pop;
  });

  useEffect(() => {
    [15, 35, 55].forEach((from, i) =>
      timers.current.push(setTimeout(() => spawn(from), i * 120))
    );
  }, []);

  useEffect(() => {
    if (rate <= 0) return undefined;
    const id = setInterval(() => spawn(), 1000 / rate);
    return () => clearInterval(id);
  }, [rate]);

  // demo mode: pop a visible balloon every now and then
  useEffect(() => {
    if (!demo) return undefined;

    const id = setInterval(() => {
      const s = stage.current.getBoundingClientRect();
      const visible = listRef.current.filter((b) => {
        const node = nodes.current.get(b.id);
        if (!node) return false;
        const r = node.getBoundingClientRect();
        const centre = r.top + r.height / 2;
        return centre > s.top + 40 && centre < s.bottom - 40;
      });
      if (visible.length > 1)
        popRef.current(visible[Math.floor(Math.random() * visible.length)].id);
    }, 1300);

    return () => clearInterval(id);
  }, [demo]);

  return (
    <div ref={stage} className="relative h-full w-full overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-accent/10 to-transparent"
      />

      {balloons.map((b) => (
        <motion.div
          key={b.id}
          initial={{ bottom: `${b.from}%` }}
          animate={{ bottom: "118%" }}
          transition={{ duration: b.dur, ease: "linear" }}
          onAnimationComplete={() =>
            setBalloons((all) => all.filter((x) => x.id !== b.id))
          }
          style={{ left: `${b.x}%` }}
          className="pointer-events-none absolute"
        >
          <motion.div
            animate={{ x: [-b.amp, b.amp], rotate: [-4, 4] }}
            transition={{
              duration: b.sway,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            style={{ originX: 0.5, originY: 1 }}
            className="flex flex-col items-center"
          >
            <button
              ref={(node) => {
                if (node) nodes.current.set(b.id, node);
                else nodes.current.delete(b.id);
              }}
              type="button"
              aria-label="Pop the balloon"
              onClick={() => pop(b.id)}
              style={{
                width: b.size,
                height: b.size * 1.2,
                background: b.tone,
                borderRadius: "50% 50% 50% 50% / 42% 42% 58% 58%",
              }}
              className="pointer-events-auto relative cursor-pointer"
            >
              <span className="absolute top-[14%] left-[18%] h-[22%] w-[14%] rotate-[25deg] rounded-full bg-white/40" />
            </button>
            <span
              aria-hidden
              style={{
                width: 0,
                height: 0,
                borderLeft: "4px solid transparent",
                borderRight: "4px solid transparent",
                borderBottom: `6px solid ${b.tone}`,
              }}
            />
            <span aria-hidden className="block h-12 w-px bg-paper/40" />
          </motion.div>
        </motion.div>
      ))}

      {pops.map((p) => (
        <div
          key={p.key}
          aria-hidden
          className="pointer-events-none absolute"
          style={{ left: p.x, top: p.y }}
        >
          <motion.span
            initial={{ scale: 0.4, opacity: 1 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{
              width: p.radius * 2,
              height: p.radius * 2,
              margin: -p.radius,
              border: `2px solid ${p.color}`,
              borderRadius: "50%",
            }}
            className="absolute"
          />
          {Array.from({ length: 10 }, (_, i) => {
            const angle = (i / 10) * Math.PI * 2;
            return (
              <motion.span
                key={i}
                initial={{
                  x: Math.cos(angle) * p.radius * 0.7,
                  y: Math.sin(angle) * p.radius * 0.7,
                  opacity: 1,
                  scale: 1,
                }}
                animate={{
                  x: Math.cos(angle) * (p.radius + 38),
                  y: Math.sin(angle) * (p.radius + 38),
                  opacity: 0,
                  scale: 0.4,
                }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                style={{
                  rotate: (angle * 180) / Math.PI + 90,
                  background: p.color,
                  width: 2,
                  height: 10,
                  marginLeft: -1,
                  marginTop: -5,
                }}
                className="absolute rounded-full"
              />
            );
          })}
        </div>
      ))}

      {!demo && (
        <>
          <p className="label pointer-events-none absolute top-4 left-4 tabular-nums">
            Popped {score}
          </p>
          <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
            Pop them
          </p>
        </>
      )}
    </div>
  );
}
