/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { bad, tone, win } from "../sound";

const sizeFor = (level) => (level <= 3 ? 3 : level <= 7 ? 4 : 5);
const countFor = (level, size) => Math.min(level + 2, Math.floor(size * size * 0.5));
const range = (n) => Array.from({ length: n }, (_, i) => i);

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const MESSAGES = {
  show: "Watch the lights",
  input: "Tap them",
  won: "Nice",
  lost: "Not quite",
};

export default function MemoryMatrix({ finish, setHud }) {
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [target, setTarget] = useState([]);
  const [found, setFound] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [phase, setPhase] = useState("show"); // show | input | won | lost
  const timers = useRef([]);
  const size = sizeFor(level);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const begin = (lv) => {
    const s = sizeFor(lv);
    const n = countFor(lv, s);
    setTarget(shuffle(range(s * s)).slice(0, n));
    setFound([]);
    setWrong(null);
    setPhase("show");
    later(() => setPhase("input"), 1000 + n * 180);
  };

  useEffect(() => {
    begin(1);
  }, []);

  useEffect(() => {
    setHud({ score, lives, level: `Level ${level}` });
  }, [score, lives, level, setHud]);

  const tap = (i) => {
    if (phase !== "input" || found.includes(i)) return;

    if (target.includes(i)) {
      const next = [...found, i];
      setFound(next);
      tone(440 + next.length * 40, 120, "triangle", 0.12);

      if (next.length === target.length) {
        setPhase("won");
        setScore((s) => s + target.length * 10);
        win();
        later(() => {
          setLevel(level + 1);
          begin(level + 1);
        }, 1000);
      }
      return;
    }

    bad();
    setWrong(i);
    setPhase("lost");
    const left = lives - 1;
    setLives(left);

    if (left <= 0) later(() => finish(score, `Reached level ${level}`), 1300);
    else later(() => begin(level), 1500);
  };

  return (
    <div className="grid h-full place-items-center p-5">
      <div className="w-full max-w-[22rem]">
        <p className="label mb-4 text-center">
          {phase === "input" ? `Tap the ${target.length} squares` : MESSAGES[phase]}
        </p>

        <motion.div
          animate={{ x: phase === "lost" ? [0, -10, 10, -6, 6, 0] : 0 }}
          transition={{ duration: 0.4 }}
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          className="grid aspect-square gap-2"
        >
          {range(size * size).map((i) => {
            const isTarget = target.includes(i);
            const isFound = found.includes(i);
            const lit =
              (phase === "show" && isTarget) || isFound || (phase === "won" && isTarget);
            const missed = phase === "lost" && isTarget && !isFound;

            let look = "border-paper/15 bg-paper/5";
            if (lit)
              look = "border-accent bg-accent shadow-[0_0_28px_var(--color-accent)]";
            else if (wrong === i) look = "border-red-400 bg-red-400/40";
            else if (missed) look = "border-accent/60 bg-accent/25";

            return (
              <motion.button
                key={i}
                type="button"
                onClick={() => tap(i)}
                disabled={phase !== "input"}
                aria-label={`Square ${i + 1}`}
                animate={{ scale: lit ? 1.05 : 1 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: phase === "show" ? target.indexOf(i) * 0.08 : 0,
                }}
                whileTap={phase === "input" ? { scale: 0.92 } : undefined}
                className={`rounded-xl border transition-colors duration-200 disabled:cursor-default ${look}`}
              />
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
