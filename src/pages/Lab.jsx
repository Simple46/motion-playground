import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Dices, Heart, Bookmark } from "lucide-react";
import { defaultValues, lab } from "../data/lab";
import { useSavedExperiments } from "../hooks/useSavedExperiments";
import { useMotionTheme } from "../hooks/useMotionTheme";

function LabCard({ item, index, saved, onToggle }) {
  const { tween, stagger } = useMotionTheme();
  const [live, setLive] = useState(false);
  const Icon = item.icon;
  const Experiment = item.Component;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...tween, delay: index * stagger }}
      className="relative"
    >
      <Link
        to={`/lab/${item.id}`}
        onFocus={() => setLive(true)}
        onBlur={() => setLive(false)}
        className="group block overflow-hidden rounded-3xl border border-paper/10 bg-paper/[0.02] transition-colors hover:border-accent"
      >
        {/* poster, replaced by a self-playing preview while hovered */}
        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && setLive(true)}
          onPointerLeave={() => setLive(false)}
          className="relative aspect-[16/10] overflow-hidden border-b border-paper/10 bg-ink"
        >
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-accent/15 via-transparent to-transparent">
            <Icon size={44} className="text-accent" />
          </div>

          {live && (
            <div
              ref={(el) => el?.setAttribute("inert", "")} // previews play themselves
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-ink"
            >
              <Experiment {...defaultValues(item)} demo />
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="label rounded-full border border-paper/10 px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight">{item.title}</h2>
          <p className="mt-2 text-paper/60">{item.blurb}</p>
          <p className="label mt-4">
            {item.difficulty} · {item.needs}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-pressed={saved}
        aria-label={saved ? "Remove from saved" : "Save experiment"}
        className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-paper/20 bg-ink/70 backdrop-blur-md transition-colors hover:border-accent"
      >
        <Heart
          size={16}
          className={saved ? "text-accent" : ""}
          fill={saved ? "currentColor" : "none"}
        />
      </button>
    </motion.article>
  );
}

export default function Lab() {
  const navigate = useNavigate();
  const { spring } = useMotionTheme();
  const { saved, toggle, isSaved } = useSavedExperiments();
  const [filter, setFilter] = useState("All");

  const filters = useMemo(
    () => ["All", ...new Set(lab.flatMap((e) => e.tags)), "Saved"],
    []
  );

  const visible = lab.filter((e) => {
    if (filter === "All") return true;
    if (filter === "Saved") return isSaved(e.id);
    return e.tags.includes(filter);
  });

  const surprise = () => {
    const pick = lab[Math.floor(Math.random() * lab.length)];
    navigate(`/lab/${pick.id}`);
  };

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-12">
        <p className="label mb-4">
          <span className="text-accent">Module 05</span> — Lab
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Animation lab
        </h1>
        <p className="mt-4 max-w-xl text-lg text-paper/60">
          Experiments you won't find in a component library. Hover a card to preview it,
          open one to tweak it live, and take the code.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={surprise}
            className="label flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            <Dices size={14} /> Surprise me
          </button>
          <Link
            to="/lab/collection"
            className="label flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            <Bookmark size={14} /> My collection ({saved.length})
          </Link>
        </div>
      </header>

      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className="label relative rounded-full border border-paper/15 px-4 py-2"
          >
            {filter === f && (
              <motion.span
                layoutId="lab-filter-pill"
                transition={spring}
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className={`relative ${filter === f ? "!text-ink" : ""}`}>
              {f === "Saved" ? `Saved (${saved.length})` : f}
            </span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-paper/60">
          Nothing saved yet. Tap the heart on an experiment to keep it here.
        </p>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((item, i) => (
            <LabCard
              key={item.id}
              item={item}
              index={i}
              saved={isSaved(item.id)}
              onToggle={toggle}
            />
          ))}
        </div>
      )}

      <p className="mt-12 text-sm text-paper/50">
        Prefer a plain list?{" "}
        <Link to="/components" className="text-accent underline underline-offset-4">
          Browse the component kit
        </Link>
        .
      </p>
    </main>
  );
}
