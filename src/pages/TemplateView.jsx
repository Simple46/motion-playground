import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Monitor,
  RotateCcw,
  Smartphone,
} from "lucide-react";
import CodeBlock from "../components/ui/CodeBlock";
import { templates } from "../data/templates";
import { sources } from "../data/sources";
import { useMotionTheme } from "../hooks/useMotionTheme";

const DEVICES = [
  { id: "desktop", icon: Monitor, width: 1400 },
  { id: "mobile", icon: Smartphone, width: 390 },
];

function buildBundle(template) {
  const files = [
    { path: template.file, code: template.source },
    ...template.uses.map((name) => sources[name]),
    sources.useMotionTheme,
  ];

  return files.map((f) => `// ===== src/${f.path} =====\n${f.code}`).join("\n\n");
}

const pillButton =
  "label flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2 transition-colors hover:border-accent hover:text-accent";

export default function TemplateView() {
  const { id } = useParams();
  const { spring, tween } = useMotionTheme();
  const [device, setDevice] = useState("desktop");
  const [showExport, setShowExport] = useState(false);
  const [replay, setReplay] = useState(0);
  const [copied, setCopied] = useState(false);

  const template = templates.find((t) => t.id === id);

  if (!template) {
    return (
      <main className="px-6 pt-32 pb-24 md:px-16">
        <h1 className="text-4xl font-bold">Template not found</h1>
        <Link
          to="/templates"
          className="mt-6 inline-block text-accent underline underline-offset-4"
        >
          Back to templates
        </Link>
      </main>
    );
  }

  const width = DEVICES.find((d) => d.id === device).width;

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(buildBundle(template));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      {/* Toolbar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/templates" className={`${pillButton} mb-4 w-fit`}>
            <ArrowLeft size={13} /> All templates
          </Link>
          <p className="label mb-1">{template.type}</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {template.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-full border border-paper/15 p-1">
            {DEVICES.map(({ id: deviceId, icon: Icon }) => (
              <button
                key={deviceId}
                onClick={() => setDevice(deviceId)}
                aria-label={`${deviceId} preview`}
                aria-pressed={device === deviceId}
                className="relative rounded-full px-4 py-2"
              >
                {device === deviceId && (
                  <motion.span
                    layoutId="device-pill"
                    transition={spring}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <Icon
                  size={16}
                  className={`relative ${device === deviceId ? "text-ink" : ""}`}
                />
              </button>
            ))}
          </div>

          <button onClick={() => setReplay((r) => r + 1)} className={pillButton}>
            <RotateCcw size={13} /> Replay
          </button>

          <button
            onClick={() => setShowExport((s) => !s)}
            aria-expanded={showExport}
            className={`label flex items-center gap-2 rounded-full border px-4 py-2 transition-colors ${
              showExport
                ? "border-accent bg-accent !text-ink"
                : "border-paper/15 hover:border-accent hover:text-accent"
            }`}
          >
            <Code2 size={13} /> Export
          </button>
        </div>
      </div>

      {/* Preview frame */}
      <motion.div
        animate={{ maxWidth: width }}
        transition={spring}
        className="mx-auto w-full overflow-hidden rounded-3xl border border-paper/15 bg-ink"
      >
        <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-3 w-3 rounded-full bg-paper/20" />
          ))}
          <span className="label mx-auto rounded-full border border-paper/10 px-4 py-1">
            yourbrand.com
          </span>
        </div>
        <template.Component key={replay} />
      </motion.div>

      {/* Export panel */}
      <AnimatePresence initial={false}>
        {showExport && (
          <motion.section
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={tween}
            className="mx-auto mt-6 max-w-5xl overflow-hidden"
          >
            <div className="rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 md:p-8">
              <p className="label mb-4">Export · {template.name}</p>

              <ol className="mb-6 space-y-2 text-paper/70">
                <li>
                  1. Build your palette, fonts and motion in the{" "}
                  <Link to="/theme" className="text-accent underline underline-offset-4">
                    Theme studio
                  </Link>{" "}
                  and paste the exported tokens into your CSS.
                </li>
                <li>2. Copy all files below into your project, keeping the paths.</li>
                <li>
                  3. Run{" "}
                  <code className="font-mono text-accent">
                    npm install motion lucide-react
                  </code>
                </li>
              </ol>

              <div className="mb-6 flex flex-wrap gap-2">
                {[...template.uses, "useMotionTheme"].map((name) => (
                  <span
                    key={name}
                    className="label rounded-full border border-paper/10 px-3 py-1"
                  >
                    {name}
                  </span>
                ))}
              </div>

              <button
                onClick={copyAll}
                className="mb-6 flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied all files" : "Copy all files"}
              </button>

              <CodeBlock code={template.source} filename={template.file} />

              <p className="mt-4 text-sm text-paper/50">
                useMotionTheme reads from the Theme studio. In your own project, replace
                it with constants or keep the theme engine too.
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
