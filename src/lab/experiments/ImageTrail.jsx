import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Camera, Cloud, Flower2, Mountain, Sun, Waves } from "lucide-react";

const ICONS = [Mountain, Sun, Waves, Cloud, Flower2, Camera];
const TONES = [
  "bg-accent text-ink",
  "bg-paper text-ink",
  "border border-paper/30 bg-ink text-accent",
  "bg-gradient-to-br from-accent to-paper text-ink",
  "border border-accent/40 bg-accent/20 text-paper",
  "border border-paper/20 bg-paper/10 text-paper",
];
const MAX_TILES = 14;

export default function ImageTrail({
  spacing = 90,
  lifetime = 1.4,
  size = 110,
  tilt = 12,
  demo = false,
}) {
  const stage = useRef(null);
  const last = useRef({ x: -9999, y: -9999 });
  const counter = useRef(0);
  const timers = useRef([]);
  const moveRef = useRef(() => {});
  const params = useRef({ spacing, lifetime, tilt });
  const [tiles, setTiles] = useState([]);

  useEffect(() => {
    params.current = { spacing, lifetime, tilt };
  });

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const stamp = (x, y) => {
    const id = counter.current;
    counter.current += 1;

    const tile = { id, x, y, rotation: (Math.random() - 0.5) * 2 * params.current.tilt };
    setTiles((all) => [...all.slice(-(MAX_TILES - 1)), tile]);

    timers.current.push(
      setTimeout(
        () => setTiles((all) => all.filter((t) => t.id !== id)),
        params.current.lifetime * 1000
      )
    );
  };

  // a new tile appears only once the cursor has travelled far enough
  const moveTo = (x, y) => {
    const distance = Math.hypot(x - last.current.x, y - last.current.y);
    if (distance < params.current.spacing) return;

    last.current = { x, y };
    stamp(x, y);
  };

  useEffect(() => {
    moveRef.current = moveTo;
  });

  // demo mode: a pretend cursor draws loops
  useEffect(() => {
    if (!demo) return undefined;

    let frame;
    const loop = (now) => {
      const el = stage.current;
      moveRef.current(
        el.clientWidth * (0.5 + 0.38 * Math.sin(now * 0.0011)),
        el.clientHeight * (0.5 + 0.3 * Math.sin(now * 0.0017 + 1))
      );
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [demo]);

  return (
    <div
      ref={stage}
      onPointerMove={(e) => {
        if (demo) return;
        const rect = stage.current.getBoundingClientRect();
        moveTo(e.clientX - rect.left, e.clientY - rect.top);
      }}
      className="relative h-full w-full touch-none overflow-hidden"
    >
      <AnimatePresence>
        {tiles.map((tile) => {
          const Icon = ICONS[tile.id % ICONS.length];

          return (
            <motion.div
              key={tile.id}
              initial={{ scale: 0.5, opacity: 0, rotate: tile.rotation - 12 }}
              animate={{ scale: 1, opacity: 1, rotate: tile.rotation }}
              exit={{ scale: 0.7, opacity: 0, transition: { duration: 0.35 } }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                left: tile.x,
                top: tile.y,
                width: size,
                height: size * 1.25,
                marginLeft: -size / 2,
                marginTop: -size * 0.625,
                zIndex: tile.id,
              }}
              className={`pointer-events-none absolute grid place-items-center rounded-2xl shadow-xl ${
                TONES[tile.id % TONES.length]
              }`}
            >
              <Icon size={size * 0.35} />
            </motion.div>
          );
        })}
      </AnimatePresence>

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Move your cursor around
        </p>
      )}
    </div>
  );
}
