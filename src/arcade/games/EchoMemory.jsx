/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { bad, tone, win } from "../sound";

const PADS = [
  { color: "#f43f5e", freq: 261.63 },
  { color: "#3b82f6", freq: 329.63 },
  { color: "#facc15", freq: 392 },
  { color: "#22c55e", freq: 523.25 },
];

const MESSAGES = {
  listen: "Listen",
  repeat: "Your turn",
  won: "Nice",
  lost: "Not quite",
};

export default function EchoMemory({ finish, setHud }) {
  const [seq, setSeq] = useState([]);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState("listen"); // listen | repeat | won | lost
  const [active, setActive] = useState(null);
  const position = useRef(0);
  const timers = useRef([]);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const flash = (pad, ms) => {
    setActive(pad);
    tone(PADS[pad].freq, ms * 1.1, "sine", 0.2);
    later(() => setActive(null), ms);
  };

  const play = (sequence) => {
    setPhase("listen");
    position.current = 0;
    const step = Math.max(260, 620 - sequence.length * 18); // it speeds up as it grows

    sequence.forEach((pad, k) => later(() => flash(pad, step * 0.65), 800 + k * step));
    later(() => setPhase("repeat"), 800 + sequence.length * step);
  };

  const grow = (previous) => {
    const next = [...previous, Math.floor(Math.random() * 4)];
    setSeq(next);
    play(next);
  };

  useEffect(() => {
    grow([]);
  }, []);

  useEffect(() => {
    setHud({ score, lives, level: `Round ${Math.max(1, seq.length)}` });
  }, [score, lives, seq.length, setHud]);

  const press = (pad) => {
    if (phase !== "repeat") return;
    flash(pad, 220);

    if (pad !== seq[position.current]) {
      bad();
      setPhase("lost");
      const left = lives - 1;
      setLives(left);

      if (left <= 0)
        later(
          () => finish(score, `Repeated ${Math.max(0, seq.length - 1)} in a row`),
          1200
        );
      else later(() => play(seq), 1500);
      return;
    }

    position.current += 1;

    if (position.current === seq.length) {
      setPhase("won");
      setScore((s) => s + seq.length * 10);
      later(win, 300);
      later(() => grow(seq), 1100);
    }
  };

  return (
    <div className="grid h-full place-items-center p-5">
      <div className="w-full max-w-[20rem]">
        <p className="label mb-4 text-center">{MESSAGES[phase]}</p>

        <motion.div
          animate={{ x: phase === "lost" ? [0, -10, 10, -6, 6, 0] : 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 gap-3"
        >
          {PADS.map((pad, i) => {
            const lit = active === i;

            return (
              <motion.button
                key={i}
                type="button"
                onClick={() => press(i)}
                disabled={phase !== "repeat"}
                aria-label={`Pad ${i + 1}`}
                animate={{
                  opacity: lit ? 1 : 0.4,
                  scale: lit ? 1.04 : 1,
                  boxShadow: lit ? `0 0 48px ${pad.color}` : `0 0 0px ${pad.color}00`,
                }}
                transition={{ duration: 0.15 }}
                whileTap={phase === "repeat" ? { scale: 0.95 } : undefined}
                style={{ background: pad.color }}
                className="aspect-square rounded-3xl disabled:cursor-default"
              />
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
