/* eslint-disable no-useless-assignment */
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Glyph, { Arrow, COLORS, SHAPES } from "../Glyph";
import { bad, good } from "../sound";

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const ri = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const norm = (a) => ((a % 360) + 360) % 360;

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- three kinds of puzzle ---------- */
function numberPuzzle(level) {
  const kind =
    level <= 3
      ? "add"
      : pick(
          level <= 6
            ? ["add", "double", "zigzag"]
            : ["add", "double", "zigzag", "growing", "square"]
        );
  let seq = [];
  let rule = "";

  if (kind === "add") {
    const start = ri(1, 20);
    const d = ri(2, 9);
    seq = Array.from({ length: 5 }, (_, i) => start + d * i);
    rule = `Add ${d} each time.`;
  } else if (kind === "double") {
    const start = ri(1, 4);
    const f = pick([2, 3]);
    seq = Array.from({ length: 5 }, (_, i) => start * f ** i);
    rule = `Multiply by ${f} each time.`;
  } else if (kind === "zigzag") {
    const a = ri(3, 9);
    const b = ri(1, a - 1);
    let v = ri(5, 20);
    seq = [v];
    for (let i = 0; i < 4; i += 1) {
      v += i % 2 === 0 ? a : -b;
      seq.push(v);
    }
    rule = `Add ${a}, then subtract ${b}, and repeat.`;
  } else if (kind === "growing") {
    let v = ri(1, 10);
    let d = ri(1, 3);
    seq = [v];
    for (let i = 0; i < 4; i += 1) {
      v += d;
      d += 1;
      seq.push(v);
    }
    rule = "The jump grows by 1 each time.";
  } else {
    const start = ri(1, 5);
    seq = Array.from({ length: 5 }, (_, i) => (start + i) ** 2);
    rule = "These are square numbers.";
  }

  const answer = seq[4];
  const options = new Set([answer]);
  while (options.size < 4) {
    const candidate = answer + pick([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]);
    if (candidate > 0) options.add(candidate);
  }

  return {
    type: "numbers",
    items: seq.slice(0, 4),
    answer,
    options: shuffle([...options]),
    rule,
  };
}

function turnPuzzle() {
  const step = pick([45, 90, 135, -45, -90, -135]);
  const start = pick([0, 45, 90, 180, 270]);
  const items = [0, 1, 2, 3].map((i) => norm(start + step * i));
  const answer = norm(start + step * 4);
  const others = shuffle(
    [0, 45, 90, 135, 180, 225, 270, 315].filter((a) => a !== answer)
  ).slice(0, 3);

  return {
    type: "turn",
    items,
    answer,
    options: shuffle([answer, ...others]),
    rule: `It turns ${Math.abs(step)} degrees ${step > 0 ? "clockwise" : "anticlockwise"} each time.`,
  };
}

const COMBOS = SHAPES.flatMap((shape) =>
  Object.keys(COLORS).map((color) => ({ shape, color, key: `${shape}-${color}` }))
);

function cyclePuzzle(level) {
  const length = level <= 4 ? 2 : level <= 8 ? 3 : 4;
  const unit = shuffle(COMBOS).slice(0, length);
  const count = length === 2 ? 4 : length === 3 ? 5 : 7;
  const items = Array.from({ length: count }, (_, i) => unit[i % length]);
  const answer = unit[count % length];
  const others = shuffle(COMBOS.filter((c) => c.key !== answer.key)).slice(0, 3);

  return {
    type: "cycle",
    items,
    answer,
    options: shuffle([answer, ...others]),
    rule: `The pattern repeats every ${length}.`,
  };
}

const makePuzzle = (level) =>
  level <= 2
    ? numberPuzzle(level)
    : pick([() => numberPuzzle(level), turnPuzzle, () => cyclePuzzle(level)])();

const same = (type, a, b) => (type === "cycle" ? a.key === b.key : a === b);

function Cell({ type, value }) {
  if (type === "numbers")
    return <span className="text-2xl font-bold tabular-nums">{value}</span>;
  if (type === "turn") return <Arrow angle={value} size={30} />;
  return <Glyph shape={value.shape} color={COLORS[value.color]} size={30} />;
}

export default function PatternDetective({ finish, setHud }) {
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [turn, setTurn] = useState(0);
  const [puzzle, setPuzzle] = useState(() => makePuzzle(1));
  const [phase, setPhase] = useState("ask"); // ask | result
  const [chosen, setChosen] = useState(null);
  const timers = useRef([]);
  const level = Math.floor(correct / 2) + 1;

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    setHud({ score, lives, level: `Level ${level}` });
  }, [score, lives, level, setHud]);

  const next = (lv) => {
    setPuzzle(makePuzzle(lv));
    setChosen(null);
    setPhase("ask");
    setTurn((t) => t + 1);
  };

  const answer = (option) => {
    if (phase !== "ask") return;
    setChosen(option);
    setPhase("result");

    if (same(puzzle.type, option, puzzle.answer)) {
      good();
      setScore((s) => s + 10 + Math.min(streak, 5) * 2);
      setStreak((s) => s + 1);
      const total = correct + 1;
      setCorrect(total);
      later(() => next(Math.floor(total / 2) + 1), 1700);
      return;
    }

    bad();
    setStreak(0);
    const left = lives - 1;
    setLives(left);
    if (left <= 0)
      later(
        () => finish(score, `Solved ${correct} pattern${correct === 1 ? "" : "s"}`),
        1900
      );
    else later(() => next(level), 1900);
  };

  const revealed = phase === "result";

  return (
    <div className="flex h-full flex-col items-center justify-center gap-7 p-5 text-center">
      <p className="label">What comes next?</p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {puzzle.items.map((item, i) => (
          <motion.div
            key={`${turn}-${i}`}
            initial={{ opacity: 0, y: 14, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: i * 0.08 }}
            className="grid h-14 w-14 place-items-center rounded-2xl border border-paper/15 bg-paper/5"
          >
            <Cell type={puzzle.type} value={item} />
          </motion.div>
        ))}

        <motion.div
          key={`${turn}-q`}
          animate={revealed ? { scale: [1, 1.15, 1] } : { opacity: [0.5, 1, 0.5] }}
          transition={revealed ? { duration: 0.4 } : { duration: 1.6, repeat: Infinity }}
          className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-dashed border-accent text-2xl font-bold text-accent"
        >
          {revealed ? <Cell type={puzzle.type} value={puzzle.answer} /> : "?"}
        </motion.div>
      </div>

      <div className="grid w-full max-w-xs grid-cols-4 gap-2">
        {puzzle.options.map((option, i) => {
          const isAnswer = same(puzzle.type, option, puzzle.answer);
          const isChosen = chosen !== null && same(puzzle.type, option, chosen);

          let look = "border-paper/20 hover:border-accent";
          if (revealed) {
            if (isAnswer) look = "border-accent bg-accent/20";
            else if (isChosen) look = "border-red-400 bg-red-400/20";
            else look = "border-paper/10 opacity-40";
          }

          return (
            <motion.button
              key={`${turn}-${i}`}
              type="button"
              onClick={() => answer(option)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: revealed && !isAnswer && !isChosen ? 0.4 : 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.06 }}
              whileTap={{ scale: 0.92 }}
              className={`grid h-16 place-items-center rounded-2xl border transition-colors ${look}`}
            >
              <Cell type={puzzle.type} value={option} />
            </motion.button>
          );
        })}
      </div>

      <p className="h-10 max-w-xs text-sm text-paper/70">{revealed ? puzzle.rule : ""}</p>
    </div>
  );
}
