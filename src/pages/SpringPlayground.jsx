import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Play, RotateCcw } from "lucide-react";
import Slider from "../components/ui/Slider";
import CodeBlock from "../components/ui/CodeBlock";
import { springPresets } from "../theme/springs";
import { analyze, curvePoints } from "../theme/springMath";
import { useMotionPrefs } from "../context/MotionPrefs";

const DEFAULT = springPresets[1];
const toParams = ({ stiffness, damping, mass }) => ({ stiffness, damping, mass });

const pill =
  "label flex items-center gap-2 rounded-full border px-4 py-2 transition-colors";

/* ---------- Curve ---------- */
const W = 600;
const H = 260;
const PAD = { left: 40, right: 16, top: 20, bottom: 30 };

function SpringCurve({ params, info }) {
  const duration = Math.max(0.5, Math.min(info.settle * 1.25, 10));
  const yMax = Math.max(1.2, 1 + info.overshoot / 100 + 0.1);

  const sx = (t) => PAD.left + (t / duration) * (W - PAD.left - PAD.right);
  const sy = (v) => H - PAD.bottom - (v / yMax) * (H - PAD.top - PAD.bottom);

  const path = useMemo(
    () =>
      curvePoints(params, duration)
        .map(([t, x], i) => `${i ? "L" : "M"}${sx(t).toFixed(1)} ${sy(x).toFixed(1)}`)
        .join(" "),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [params.stiffness, params.damping, params.mass, duration, yMax]
  );

  const settleX = sx(Math.min(info.settle, duration));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Spring curve"
    >
      {/* baseline and target */}
      <line
        x1={PAD.left}
        x2={W - PAD.right}
        y1={sy(0)}
        y2={sy(0)}
        className="stroke-paper/20"
      />
      <line
        x1={PAD.left}
        x2={W - PAD.right}
        y1={sy(1)}
        y2={sy(1)}
        strokeDasharray="4 4"
        className="stroke-paper/30"
      />
      <text
        x={PAD.left - 8}
        y={sy(1) + 4}
        textAnchor="end"
        className="fill-paper/50 font-mono"
        fontSize="11"
      >
        1
      </text>
      <text
        x={PAD.left - 8}
        y={sy(0) + 4}
        textAnchor="end"
        className="fill-paper/50 font-mono"
        fontSize="11"
      >
        0
      </text>

      {/* settle marker */}
      <line
        x1={settleX}
        x2={settleX}
        y1={PAD.top}
        y2={sy(0)}
        strokeDasharray="3 5"
        className="stroke-accent/40"
      />
      <text
        x={settleX}
        y={H - 8}
        textAnchor="middle"
        className="fill-accent font-mono"
        fontSize="11"
      >
        {info.settle.toFixed(2)}s
      </text>
      <text x={PAD.left} y={H - 8} className="fill-paper/50 font-mono" fontSize="11">
        0s
      </text>

      {/* the curve */}
      <motion.path
        initial={false}
        animate={{ d: path }}
        transition={{ duration: 0.15 }}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-accent"
      />
    </svg>
  );
}

/* ---------- Stats ---------- */
function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-paper/10 p-4">
      <p className="label mb-1">{label}</p>
      <p className="font-mono text-lg font-bold">{value}</p>
    </div>
  );
}

/* ---------- Live demos ---------- */
function Demos({ params }) {
  const { reduced } = useMotionPrefs();
  const [atEnd, setAtEnd] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const spring = { type: "spring", ...params };

  const play = () => {
    setAtEnd((e) => !e);
    setPopKey((k) => k + 1);
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="label">Live demo</p>
        <button onClick={play} className={`${pill} border-accent bg-accent !text-ink`}>
          <Play size={13} /> Play
        </button>
      </div>

      {reduced && (
        <p className="mb-4 text-sm text-paper/60">
          Reduced motion is on, so these previews stay still. Turn it off in the Control
          section of the Showcase.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-[1fr_180px]">
        <div
          className={`flex items-center rounded-full border border-paper/10 p-2 ${
            atEnd ? "justify-end" : "justify-start"
          }`}
        >
          <motion.div
            layout
            transition={spring}
            className="h-14 w-14 rounded-full bg-accent"
          />
        </div>

        <div className="grid h-28 place-items-center rounded-3xl border border-paper/10">
          <motion.div
            key={popKey}
            initial={{ scale: 0.4, rotate: -24, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={spring}
            className="h-16 w-16 rounded-2xl border-2 border-accent"
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function SpringPlayground() {
  const [params, setParams] = useState(toParams(DEFAULT));
  const [format, setFormat] = useState("jsx");

  const info = useMemo(() => analyze(params), [params]);
  const set = (key) => (value) => setParams((p) => ({ ...p, [key]: value }));

  const activePreset = springPresets.find(
    (p) =>
      p.stiffness === params.stiffness &&
      p.damping === params.damping &&
      p.mass === params.mass
  );

  const { stiffness, damping, mass } = params;
  const code =
    format === "jsx"
      ? `transition={{ type: "spring", stiffness: ${stiffness}, damping: ${damping}, mass: ${mass} }}`
      : `export const spring = {\n  type: "spring",\n  stiffness: ${stiffness},\n  damping: ${damping},\n  mass: ${mass},\n};`;

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-12">
        <p className="label mb-4">
          <span className="text-accent">Module 04</span> — Springs
        </p>
        <h1 className="text-5xl leading-[1.02] font-bold tracking-tight md:text-7xl">
          Spring playground
        </h1>
        <p className="mt-4 max-w-xl text-lg text-paper/60">
          Springs have no fixed duration. Three numbers decide how they feel. Drag the
          sliders and watch the curve, the stats and the demo change together.
        </p>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        {/* Controls */}
        <div className="space-y-6 rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 lg:sticky lg:top-24 lg:self-start">
          <div>
            <p className="label mb-3">Presets</p>
            <div className="flex flex-wrap gap-2">
              {springPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setParams(toParams(preset))}
                  className={`${pill} ${
                    activePreset?.name === preset.name
                      ? "border-accent bg-accent !text-ink"
                      : "border-paper/15 hover:border-accent hover:text-accent"
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <Slider
            label="Stiffness"
            hint="How hard the spring pulls toward the target. Higher is faster."
            value={stiffness}
            min={10}
            max={1000}
            step={1}
            onChange={set("stiffness")}
          />
          <Slider
            label="Damping"
            hint="Friction. Lower means more bounce, higher means it calms down quickly."
            value={damping}
            min={1}
            max={100}
            step={1}
            onChange={set("damping")}
          />
          <Slider
            label="Mass"
            hint="How heavy the object feels. Heavier is slower to start and to stop."
            value={mass}
            min={0.1}
            max={10}
            step={0.1}
            onChange={set("mass")}
            format={(v) => v.toFixed(1)}
          />

          <button
            onClick={() => setParams(toParams(DEFAULT))}
            className={`${pill} border-paper/15 hover:border-accent hover:text-accent`}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        {/* Output */}
        <div className="min-w-0 space-y-6">
          <div className="rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
            <p className="label mb-4">Position over time</p>
            <SpringCurve params={params} info={info} />
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat label="Feel" value={info.feel} />
              <Stat label="Damping ratio" value={info.zeta.toFixed(2)} />
              <Stat label="Settles in ≈" value={`${info.settle.toFixed(2)}s`} />
              <Stat label="Overshoot" value={`${info.overshoot.toFixed(0)}%`} />
            </div>
            <p className="mt-4 text-sm text-paper/50">
              The dashed line is the target. Anything above it is overshoot. Settle time
              is when the motion stays within 1% of the target, so it is an estimate.
            </p>
          </div>

          <div className="rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
            <Demos params={params} />
          </div>

          <div className="rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="label">Copy the values</p>
              <div className="flex gap-2">
                {[
                  ["jsx", "JSX prop"],
                  ["config", "Config object"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setFormat(id)}
                    className={`${pill} ${
                      format === id
                        ? "border-accent bg-accent !text-ink"
                        : "border-paper/15 hover:border-accent hover:text-accent"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <CodeBlock code={code} filename="transition" />
          </div>
        </div>
      </div>
    </main>
  );
}
