import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Glyph, { COLORS, SHAPES } from "../Glyph";
import { bad, good, win } from "../sound";

const COLOR_NAMES = Object.keys(COLORS);
const START_TIME = 45;
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const rand = (min, max) => min + Math.random() * (max - min);

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeWave(wave) {
  const color = pick(COLOR_NAMES);
  const shape = pick(SHAPES);
  const targets = 2 + Math.min(2, Math.floor(wave / 3));
  const total = Math.min(24, 8 + wave * 2);
  const items = [];

  const add = (c, s, target) =>
    items.push({
      id: items.length,
      color: c,
      shape: s,
      target,
      bob: rand(1.6, 2.8) * (wave >= 5 ? 0.7 : 1), // later waves move faster
      delay: rand(0, 1.5),
    });

  for (let i = 0; i < targets; i += 1) add(color, shape, true);

  // look-alikes make it a real test of attention
  for (let i = 0; i < 2; i += 1)
    add(color, pick(SHAPES.filter((s) => s !== shape)), false);
  for (let i = 0; i < 2; i += 1)
    add(pick(COLOR_NAMES.filter((c) => c !== color)), shape, false);

  while (items.length < total) {
    const c = pick(COLOR_NAMES);
    const s = pick(SHAPES);
    if (c !== color || s !== shape) add(c, s, false);
  }

  return {
    color,
    shape,
    targets,
    items: shuffle(items).map((item, i) => ({ ...item, id: i })),
  };
}

export default function FocusFrenzy({ finish, setHud }) {
  const [wave, setWave] = useState(1);
  const [data, setData] = useState(() => makeWave(1));
  const [found, setFound] = useState([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [time, setTime] = useState(START_TIME);
  const [miss, setMiss] = useState(null);
  const timers = useRef([]);
  const ended = useRef(false);
  const over = time <= 0;

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (over) return undefined;
    const id = setInterval(() => setTime((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [over]);

  useEffect(() => {
    if (!over || ended.current) return;
    ended.current = true;
    finish(score, `Cleared ${wave - 1} wave${wave === 2 ? "" : "s"}`);
  }, [over, score, wave, finish]);

  useEffect(() => {
    setHud({ score, time, level: `Wave ${wave}` });
  }, [score, time, wave, setHud]);

  const tap = (item) => {
    if (over || found.includes(item.id)) return;

    if (item.target) {
      good();
      const next = [...found, item.id];
      setFound(next);
      setScore((s) => s + 10 + Math.min(combo, 5) * 2);
      setCombo((c) => c + 1);

      if (next.length === data.targets) {
        win();
        setTime((t) => Math.min(t + 2, 60));
        later(() => {
          const upcoming = wave + 1;
          setWave(upcoming);
          setData(makeWave(upcoming));
          setFound([]);
        }, 450);
      }
      return;
    }

    bad();
    setCombo(0);
    setTime((t) => Math.max(0, t - 3));
    setMiss(item.id);
    later(() => setMiss(null), 350);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-center gap-3 px-5 py-4 text-center">
        <p className="text-lg font-bold tracking-tight">
          Tap every <span style={{ color: COLORS[data.color] }}>{data.color}</span>{" "}
          {data.shape}
        </p>
        <Glyph shape={data.shape} color={COLORS[data.color]} size={26} />
      </div>

      <div
        style={{
          gridTemplateColumns: `repeat(${data.items.length <= 12 ? 4 : 5}, minmax(0, 1fr))`,
        }}
        className="grid flex-1 content-center gap-1 overflow-hidden px-4 pb-4"
      >
        {data.items.map((item) => {
          const gone = found.includes(item.id);

          return (
            <motion.div
              key={`${wave}-${item.id}`}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: item.bob,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
              className="grid place-items-center"
            >
              <motion.button
                type="button"
                onClick={() => tap(item)}
                aria-label={`${item.color} ${item.shape}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  gone
                    ? { scale: 0, opacity: 0 }
                    : miss === item.id
                      ? { x: [0, -6, 6, -4, 4, 0] }
                      : { scale: 1, opacity: 1, x: 0 }
                }
                transition={{
                  duration: 0.3,
                  delay: gone || miss === item.id ? 0 : item.id * 0.03,
                }}
                whileTap={{ scale: 0.85 }}
                className="p-1.5"
              >
                <Glyph shape={item.shape} color={COLORS[item.color]} size={44} />
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
