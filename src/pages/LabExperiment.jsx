import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Maximize2,
  Minimize2,
  RotateCcw,
} from "lucide-react";
import CodeBlock from "../components/ui/CodeBlock";
import Slider from "../components/ui/Slider";
import ToggleRow from "../components/ui/ToggleRow";
import { defaultValues, lab } from "../data/lab";
import { useSavedExperiments } from "../hooks/useSavedExperiments";
import { useMotionPrefs } from "../context/MotionPrefs";

const pill =
  "label flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent";

function ExperimentView({ item }) {
  const { reduced } = useMotionPrefs();
  const { isSaved, toggle } = useSavedExperiments();
  const stageRef = useRef(null);
  const [values, setValues] = useState(() => defaultValues(item));
  const [fullscreen, setFullscreen] = useState(false);

  const Experiment = item.Component;
  const next = lab[(lab.findIndex((e) => e.id === item.id) + 1) % lab.length];
  const saved = isSaved(item.id);
  const set = (key) => (value) => setValues((v) => ({ ...v, [key]: value }));

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else stageRef.current?.requestFullscreen?.();
  };

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link to="/lab" className={`${pill} mb-5 w-fit`}>
            <ArrowLeft size={13} /> All experiments
          </Link>
          <div className="mb-3 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="label rounded-full border border-paper/10 px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-3 max-w-xl text-lg text-paper/60">{item.blurb}</p>
        </div>

        <button
          type="button"
          onClick={() => toggle(item.id)}
          aria-pressed={saved}
          className={`${pill} ${saved ? "!border-accent !text-accent" : ""}`}
        >
          <Heart size={14} fill={saved ? "currentColor" : "none"} />
          {saved ? "Saved" : "Save"}
        </button>
      </header>

      {reduced && (
        <p className="mb-4 text-sm text-paper/60">
          Reduced motion is on, so some experiments will look still. Turn it off in the
          Control section of the Showcase.
        </p>
      )}

      {/* Stage */}
      <div
        ref={stageRef}
        className="relative h-[60vh] min-h-[380px] overflow-hidden rounded-3xl border border-paper/10 bg-ink"
      >
        <Experiment {...values} />

        {typeof document !== "undefined" && document.fullscreenEnabled && (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="absolute top-3 right-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-paper/20 bg-ink/70 backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
          >
            {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        )}
      </div>

      {/* Controls and notes */}
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
        <section className="min-w-0 space-y-6 rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
          <div className="flex items-center justify-between">
            <p className="label">Tweak it</p>
            <button
              type="button"
              onClick={() => setValues(defaultValues(item))}
              className="label flex items-center gap-2 transition-colors hover:text-accent"
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          {item.controls.map((c) =>
            c.type === "toggle" ? (
              <ToggleRow
                key={c.key}
                label={c.label}
                hint={c.hint}
                value={values[c.key]}
                onChange={set(c.key)}
              />
            ) : (
              <Slider
                key={c.key}
                label={c.label}
                hint={c.hint}
                value={values[c.key]}
                min={c.min}
                max={c.max}
                step={c.step}
                onChange={set(c.key)}
                format={c.format}
              />
            )
          )}
        </section>

        <section className="min-w-0 rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
          <p className="label mb-4">How it works</p>
          <ul className="space-y-3">
            {item.notes.map((note) => (
              <li key={note} className="flex gap-3 text-paper/70">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {note}
              </li>
            ))}
          </ul>
          <p className="label mt-6">
            {item.difficulty} · {item.needs}
          </p>
        </section>
      </div>

      {/* Source */}
      <div className="mt-6 min-w-0">
        <CodeBlock code={item.source} filename={item.file} />
      </div>

      <div className="mt-8 flex justify-end">
        <Link to={`/lab/${next.id}`} className={pill}>
          Next: {next.title} <ArrowRight size={13} />
        </Link>
      </div>
    </main>
  );
}

export default function LabExperiment() {
  const { id } = useParams();
  const item = lab.find((e) => e.id === id);

  if (!item) {
    return (
      <main className="px-6 pt-32 pb-24 md:px-16">
        <h1 className="text-4xl font-bold">Experiment not found</h1>
        <Link
          to="/lab"
          className="mt-6 inline-block text-accent underline underline-offset-4"
        >
          Back to the lab
        </Link>
      </main>
    );
  }

  // the key resets the sliders when you move to another experiment
  return <ExperimentView key={item.id} item={item} />;
}
