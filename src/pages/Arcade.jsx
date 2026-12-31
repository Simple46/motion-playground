/* eslint-disable react-hooks/purity */
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Check, Flame } from "lucide-react";
import { arcade } from "../data/arcade";
import { currentStreak, dayKey, useArcade } from "../arcade/store";
import { useMotionTheme } from "../hooks/useMotionTheme";

export default function Arcade() {
  const stats = useArcade();
  const { tween, stagger } = useMotionTheme();

  const streak = currentStreak(stats);
  const today = dayKey();
  const pick = arcade[Math.floor(Date.now() / 864e5) % arcade.length];
  const PickIcon = pick.icon;

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-10 max-w-2xl">
        <p className="label mb-4">
          <span className="text-accent">Arcade</span> — Brain games
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Play for two minutes
        </h1>
        <p className="mt-4 text-lg text-paper/60">
          Five quick games for memory, focus and logic. No account, no ads. Your scores
          stay on this device.
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2 font-mono text-xs tracking-wider uppercase">
          <Flame size={14} className={streak ? "text-accent" : "text-paper/40"} />
          {streak ? `${streak} day streak` : "Play one game to start a streak"}
        </p>
      </header>

      <Link
        to={`/arcade/${pick.id}`}
        className="group mb-6 flex items-center justify-between gap-4 rounded-3xl bg-accent p-6 text-ink transition-opacity hover:opacity-95 md:p-8"
      >
        <div className="flex items-center gap-5">
          <PickIcon size={36} className="shrink-0" />
          <div>
            <p className="font-mono text-xs tracking-wider uppercase opacity-70">
              Today's pick
            </p>
            <p className="text-2xl font-bold tracking-tight md:text-3xl">{pick.title}</p>
          </div>
        </div>
        <ArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {arcade.map((game, i) => {
          const Icon = game.icon;
          const record = stats.games[game.id];

          return (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...tween, delay: i * stagger }}
              whileHover={{ y: -6 }}
            >
              <Link
                to={`/arcade/${game.id}`}
                className="flex min-h-[220px] flex-col justify-between rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 transition-colors hover:border-accent"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-ink">
                      <Icon size={22} />
                    </span>
                    {record?.last === today && (
                      <span className="flex items-center gap-1 font-mono text-xs tracking-wider text-accent uppercase">
                        <Check size={14} /> Played today
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">{game.title}</h2>
                  <p className="mt-2 text-paper/60">{game.blurb}</p>
                </div>
                <p className="label mt-5">
                  {game.skill}
                  {record ? ` · Best ${record.best}` : ""}
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-10 max-w-xl text-sm text-paper/50">
        Just for fun. These are quick mental warm-ups, not a medical test or an IQ score.
      </p>
    </main>
  );
}
