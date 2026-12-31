import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Check,
  Copy,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { recordResult, setMuted, useArcade } from "./store";
import { SITE_URL } from "../config/site";

const STAT = "font-mono text-xs tracking-wider text-paper/60 uppercase";

function Hud({ hud, muted, onQuit }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-paper/10 px-5 py-3">
      <div className="flex items-center gap-4">
        <p className={STAT}>
          Score{" "}
          <span className="ml-1 text-sm text-paper tabular-nums">{hud.score ?? 0}</span>
        </p>
        {hud.level && <p className={STAT}>{hud.level}</p>}
        {hud.time !== undefined && (
          <p className={`${STAT} tabular-nums ${hud.time <= 10 ? "!text-red-400" : ""}`}>
            {hud.time}s
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {hud.lives !== undefined && (
          <div className="flex gap-1" role="img" aria-label={`${hud.lives} lives left`}>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                size={16}
                className={i < hud.lives ? "fill-accent text-accent" : "text-paper/25"}
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setMuted(!muted)}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="text-paper/60 transition-colors hover:text-accent"
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <button
          type="button"
          onClick={onQuit}
          aria-label="Quit this game"
          className="text-paper/60 transition-colors hover:text-accent"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

export default function GameFrame({ game, children }) {
  const stats = useArcade();
  const best = stats.games[game.id]?.best ?? 0;
  const Icon = game.icon;

  const [phase, setPhase] = useState("intro"); // intro | play | over
  const [run, setRun] = useState(0);
  const [hud, setHud] = useState({ score: 0 });
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const start = () => {
    setHud({ score: 0 });
    setResult(null);
    setCopied(false);
    setRun((r) => r + 1);
    setPhase("play");
  };

  const finish = useCallback(
    (score, summary) => {
      const outcome = recordResult(game.id, score);
      setResult({ score, summary, ...outcome });
      setPhase("over");
    },
    [game.id]
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${game.title}: ${result.score} points (${result.summary}). Can you beat me? ${SITE_URL}/arcade/${game.id}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked, so nothing happens
    }
  };

  const button =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors";

  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-paper/10 bg-paper/[0.03]">
      {phase === "play" && (
        <Hud hud={hud} muted={stats.muted} onQuit={() => setPhase("intro")} />
      )}

      <div className="relative h-[33rem]">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center"
            >
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent text-ink">
                <Icon size={30} />
              </span>
              <div>
                <p className="label mb-2">{game.skill}</p>
                <h2 className="text-3xl font-bold tracking-tight">{game.title}</h2>
              </div>
              <ul className="space-y-1.5 text-left text-paper/70">
                {game.howTo.map((line) => (
                  <li key={line} className="flex gap-2">
                    <Check size={16} className="mt-1 shrink-0 text-accent" />
                    {line}
                  </li>
                ))}
              </ul>
              {best > 0 && <p className="label">Your best: {best}</p>}
              <button
                type="button"
                onClick={start}
                className={`${button} bg-accent text-ink hover:opacity-90`}
              >
                <Play size={16} /> {best > 0 ? "Play again" : "Play"}
              </button>
            </motion.div>
          )}

          {phase === "play" && (
            <motion.div
              key={`play-${run}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              {children({ finish, setHud })}
            </motion.div>
          )}

          {phase === "over" && result && (
            <motion.div
              key="over"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center"
            >
              <Trophy size={34} className="text-accent" />
              {result.isBest && <p className="label !text-accent">New best</p>}
              <p className="text-7xl font-bold tracking-tighter tabular-nums">
                {result.score}
              </p>
              <p className="text-paper/60">{result.summary}</p>
              <div className="flex items-center gap-4 font-mono text-xs tracking-wider text-paper/60 uppercase">
                <span>Best {result.best}</span>
                <span className="flex items-center gap-1">
                  <Flame size={14} className="text-accent" />
                  {result.streak} day{result.streak === 1 ? "" : "s"}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={start}
                  className={`${button} bg-accent text-ink hover:opacity-90`}
                >
                  <RotateCcw size={16} /> Play again
                </button>
                <button
                  type="button"
                  onClick={copy}
                  className={`${button} border border-paper/20 hover:border-accent hover:text-accent`}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
                  {copied ? "Copied" : "Copy score"}
                </button>
              </div>
              <Link to="/arcade" className="label mt-1 hover:text-accent">
                All games
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
