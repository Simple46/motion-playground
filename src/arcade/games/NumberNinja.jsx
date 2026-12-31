/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { bad, good } from "../sound";

const ORDINALS = [
  "first",
  "second",
  "third",
  "fourth",
  "fifth",
  "sixth",
  "seventh",
  "eighth",
];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeRound(level) {
  const length = Math.min(8, 3 + Math.floor((level - 1) / 2));
  const speed = Math.max(450, 950 - level * 45);
  const seq = Array.from({ length }, () => 1 + Math.floor(Math.random() * 9));

  const kinds = ["nth", "last"];
  if (level >= 3) kinds.push("fromEnd");
  if (level >= 4) kinds.push("sum");
  const kind = pick(kinds);

  let text;
  let answer;

  if (kind === "nth") {
    const i = Math.floor(Math.random() * length);
    text = `What was the ${ORDINALS[i]} number?`;
    answer = seq[i];
  } else if (kind === "last") {
    text = "What was the last number?";
    answer = seq[length - 1];
  } else if (kind === "fromEnd") {
    const i = 2 + Math.floor(Math.random() * Math.min(3, length - 1));
    text = `What was the ${ORDINALS[i - 1]} number from the end?`;
    answer = seq[length - i];
  } else {
    text = "What is the sum of all the numbers?";
    answer = seq.reduce((a, b) => a + b, 0);
  }

  // wrong answers are numbers that really appeared, so guessing does not work
  const options = new Set([answer]);
  while (options.size < 4) {
    const candidate =
      kind === "sum"
        ? answer + pick([-4, -3, -2, -1, 1, 2, 3, 4])
        : pick([...seq, 1 + Math.floor(Math.random() * 9)]);
    if (candidate > 0) options.add(candidate);
  }

  return { seq, speed, text, answer, options: shuffle([...options]) };
}

export default function NumberNinja({ finish, setHud }) {
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(null);
  const [phase, setPhase] = useState("show"); // show | ask | result
  const [shown, setShown] = useState(null);
  const [chosen, setChosen] = useState(null);
  const timers = useRef([]);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const begin = (lv) => {
    const next = makeRound(lv);
    setRound(next);
    setChosen(null);
    setShown(null);
    setPhase("show");

    next.seq.forEach((n, k) => {
      later(() => setShown({ n, k }), 700 + k * next.speed);
      later(() => setShown(null), 700 + k * next.speed + next.speed * 0.72);
    });
    later(() => setPhase("ask"), 700 + next.seq.length * next.speed + 100);
  };

  useEffect(() => {
    begin(1);
  }, []);

  useEffect(() => {
    setHud({ score, lives, level: `Level ${level}` });
  }, [score, lives, level, setHud]);

  const answer = (option) => {
    if (phase !== "ask") return;
    setChosen(option);
    setPhase("result");

    if (option === round.answer) {
      good();
      setScore((s) => s + 10 + round.seq.length * 3);
      later(() => {
        setLevel(level + 1);
        begin(level + 1);
      }, 1400);
      return;
    }

    bad();
    const left = lives - 1;
    setLives(left);
    if (left <= 0) later(() => finish(score, `Reached level ${level}`), 1600);
    else later(() => begin(level), 1600);
  };

  if (!round) return null;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 p-6 text-center">
      {phase === "show" && (
        <>
          <p className="label">Remember the numbers</p>
          <div className="grid h-40 place-items-center">
            <AnimatePresence mode="popLayout">
              {shown && (
                <motion.span
                  key={shown.k}
                  initial={{ opacity: 0, y: 24, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 1.1 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="text-9xl leading-none font-bold tracking-tighter text-accent tabular-nums"
                >
                  {shown.n}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="flex gap-2" aria-hidden>
            {round.seq.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-6 rounded-full transition-colors ${shown && i <= shown.k ? "bg-accent" : "bg-paper/15"}`}
              />
            ))}
          </div>
        </>
      )}

      {phase !== "show" && (
        <>
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl leading-tight font-bold tracking-tight"
          >
            {round.text}
          </motion.h3>

          <div className="grid w-full max-w-xs grid-cols-2 gap-3">
            {round.options.map((option, i) => {
              const isAnswer = option === round.answer;
              let look = "border-paper/20 hover:border-accent";
              if (phase === "result") {
                if (isAnswer) look = "border-accent bg-accent text-ink";
                else if (option === chosen) look = "border-red-400 bg-red-400/30";
                else look = "border-paper/10 opacity-40";
              }

              return (
                <motion.button
                  key={option}
                  type="button"
                  onClick={() => answer(option)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileTap={{ scale: 0.94 }}
                  className={`rounded-2xl border py-5 text-3xl font-bold tabular-nums transition-colors ${look}`}
                >
                  {option}
                </motion.button>
              );
            })}
          </div>

          {phase === "result" && (
            <p className="font-mono text-sm tracking-widest text-paper/60">
              {round.seq.join("  ·  ")}
            </p>
          )}
        </>
      )}
    </div>
  );
}
