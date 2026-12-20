/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  Copy,
  Gauge,
  Layers,
  Plus,
  RotateCcw,
  Play,
  Trash2,
  TriangleAlert,
  Zap,
  Link2,
} from "lucide-react";
import { useTheme, ensureFont } from "../context/ThemeContext";
import { motionPresets } from "../theme/presets";
import { contrast, luminance } from "../theme/color";


import SharedThemeBanner from "../components/theme/SharedThemeBanner";
import { useCopy } from "../hooks/useCopy";
import { absoluteLink } from "../lib/share";
import { themeToParams } from "../theme/shareTheme";

const inputClass =
  "w-full rounded-xl border border-white/15 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-lime";

function Block({ title, note, className = "", children }) {
  return (
    <div
      className={`min-w-0 rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 ${className}`}
    >
      <p className="label mb-2">{title}</p>
      <p className="mb-5 text-sm text-paper/60">{note}</p>
      {children}
    </div>
  );
}

/* ---------- Mini preview (mobile only, stays on screen while you edit) ---------- */
function MiniPreview() {
  const { colors, motion: preset } = useTheme();

  return (
    <div className="sticky top-[76px] z-30 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink/85 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="min-w-0">
        <p className="truncate text-xl leading-none font-bold">Aa Motion</p>
        <p className="label mt-1 truncate">{preset.name} motion</p>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <div className="flex">
          {[colors.ink, colors.paper, colors.accent].map((c, i) => (
            <span
              key={i}
              style={{ background: c }}
              className="-ml-1.5 h-6 w-6 rounded-full border border-white/25 first:ml-0"
            />
          ))}
        </div>
        <span className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink">
          Button
        </span>
      </div>
    </div>
  );
}

/* ---------- Palette ---------- */
function PaletteBlock({ className }) {
  const t = useTheme();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [name, setName] = useState("");

  useEffect(() => () => t.setDraft(null), []); // clear live draft on leave

  const open = () => {
    const c = { ...t.colors };
    setDraft(c);
    t.setDraft(c);
    setEditing(true);
  };
  const change = (k, v) => {
    const c = { ...draft, [k]: v };
    setDraft(c);
    t.setDraft(c);
  };
  const cancel = () => {
    t.setDraft(null);
    setEditing(false);
  };
  const save = () => {
    t.addPalette(name.trim() || "My palette", draft);
    t.setDraft(null);
    setEditing(false);
    setName("");
  };
  const pick = (id) => {
    if (editing) cancel();
    t.setPaletteId(id);
  };

  return (
    <Block
      className={className}
      title="01 · Palette"
      note="Three tokens drive the whole UI: background, text and accent. Everything else (borders, glows, muted text) is derived from them with opacity."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
        {t.allPalettes.map((p) => {
          const on = t.palette.id === p.id && !editing;
          return (
            <div key={p.id} className="relative min-w-0">
              <button
                onClick={() => pick(p.id)}
                className={`w-full rounded-2xl border p-3 text-left transition-colors ${
                  on ? "border-lime" : "border-white/10 hover:border-white/30"
                }`}
              >
                <div className="mb-2 flex">
                  {[p.colors.ink, p.colors.paper, p.colors.accent].map((c, i) => (
                    <span
                      key={i}
                      style={{ background: c }}
                      className="-ml-1.5 h-6 w-6 rounded-full border border-white/25 first:ml-0"
                    />
                  ))}
                </div>
                <p className="truncate pr-6 text-sm font-bold">{p.name}</p>
              </button>
              {p.custom && (
                <button
                  onClick={() => t.removePalette(p.id)}
                  aria-label="Delete palette"
                  className="absolute right-1 bottom-2 rounded-full p-2 text-paper/50 hover:text-lime"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {!editing ? (
        <button
          onClick={open}
          className="label mt-5 flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 transition-colors hover:border-lime hover:text-lime"
        >
          <Plus size={14} /> Create your own
        </button>
      ) : (
        <div className="mt-5 space-y-4 rounded-2xl border border-white/10 p-4">
          {[
            ["ink", "Background"],
            ["paper", "Text"],
            ["accent", "Accent"],
          ].map(([k, l]) => (
            <label key={k} className="flex flex-wrap items-center justify-between gap-3">
              <span className="label">{l}</span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-xs text-paper/60">{draft[k]}</span>
                <input
                  type="color"
                  value={draft[k]}
                  onChange={(e) => change(k, e.target.value)}
                  className="h-10 w-14 cursor-pointer rounded-md border border-white/20 bg-transparent p-0.5"
                />
              </span>
            </label>
          ))}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Palette name"
            className={inputClass}
          />
          <div className="flex flex-wrap gap-2">
            <button
              onClick={save}
              className="flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink"
            >
              <Check size={16} /> Save palette
            </button>
            <button
              onClick={cancel}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm hover:border-white/40"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </Block>
  );
}

/* ---------- Fonts ---------- */
function FontBlock({ className }) {
  const t = useTheme();
  const [heading, setHeading] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // load every font so each card previews in its own typeface
  useEffect(() => {
    t.allFonts.forEach((f) => {
      ensureFont(f.heading).catch(() => {});
      ensureFont(f.body).catch(() => {});
    });
  }, [t.allFonts.length]);

  const add = async () => {
    setBusy(true);
    setError("");
    const res = await t.addFont(heading, body);
    setBusy(false);
    if (res.ok) {
      setHeading("");
      setBody("");
    } else setError(res.error);
  };

  return (
    <Block
      className={className}
      title="02 · Fonts"
      note="A font pair is a heading font plus a body font. Contrast between them (serif with sans) gives personality, while one family keeps it clean."
    >
      <div className="space-y-3">
        {t.allFonts.map((f) => (
          <div key={f.id} className="relative min-w-0">
            <button
              onClick={() => t.setFontId(f.id)}
              className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                t.font.id === f.id
                  ? "border-lime"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <span
                style={{ fontFamily: `"${f.heading}", sans-serif` }}
                className="block truncate pr-8 text-2xl leading-tight font-bold"
              >
                Aa Motion
              </span>
              <span
                style={{ fontFamily: `"${f.body}", sans-serif` }}
                className="block truncate pr-8 text-sm text-paper/60"
              >
                {f.name}
              </span>
            </button>
            {f.custom && (
              <button
                onClick={() => t.removeFont(f.id)}
                aria-label="Delete font pair"
                className="absolute top-2 right-2 rounded-full p-2 text-paper/50 hover:text-lime"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-3 rounded-2xl border border-white/10 p-4">
        <p className="label">Add your own (any Google Font)</p>
        <input
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          placeholder="Heading font, e.g. Outfit"
          className={inputClass}
        />
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Body font (optional)"
          className={inputClass}
        />
        {error && <p className="text-sm text-lime">{error}</p>}
        <button
          onClick={add}
          disabled={busy}
          className="flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink disabled:opacity-50"
        >
          <Plus size={16} /> {busy ? "Checking..." : "Add font pair"}
        </button>
      </div>
    </Block>
  );
}

/* ---------- Motion ---------- */
function MotionBlock({ className }) {
  const t = useTheme();

  return (
    <Block
      className={className}
      title="03 · Motion personality"
      note="Springs have no fixed duration, so stiffness and damping set the feel. High stiffness is fast, low damping bounces."
    >
      <div className="grid grid-cols-2 gap-3">
        {motionPresets.map((m) => (
          <button
            key={m.id}
            onClick={() => t.setMotionId(m.id)}
            className={`rounded-2xl border p-3 text-left transition-colors ${
              t.motionId === m.id
                ? "border-lime"
                : "border-white/10 hover:border-white/30"
            }`}
          >
            <p className="font-bold">{m.name}</p>
            <p className="mt-1 font-mono text-[11px] text-paper/50">
              k{m.spring.stiffness} · d{m.spring.damping}
            </p>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-paper/60">{t.motion.note}</p>
    </Block>
  );
}

/* ---------- Live preview ---------- */
const cards = [
  { icon: Zap, title: "Fast" },
  { icon: Layers, title: "Layered" },
  { icon: Gauge, title: "Smooth" },
];

function Preview({ replay }) {
  const { motion: m } = useTheme();
  const list = { hidden: {}, show: { transition: { staggerChildren: m.stagger } } };
  const rise = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: m.duration, ease: m.ease } },
  };
  const pop = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: m.spring },
  };

  return (
    <motion.div
      key={replay}
      variants={list}
      initial="hidden"
      animate="show"
      className="rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10"
    >
      <motion.p variants={rise} className="label mb-4 flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-lime" /> Live preview
      </motion.p>
      <motion.h2
        variants={rise}
        className="text-3xl leading-[1.05] font-bold tracking-tight sm:text-4xl md:text-6xl"
      >
        Build something <span className="text-lime">people remember</span>
      </motion.h2>
      <motion.p variants={rise} className="mt-4 max-w-md text-paper/60">
        This is your theme on a real landing page. Change a palette, font or motion style
        and watch it update.
      </motion.p>
      <motion.div variants={rise} className="mt-6 flex flex-wrap gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={m.spring}
          className="rounded-full bg-lime px-6 py-3 font-bold text-ink"
        >
          Get started
        </motion.button>
        <button className="rounded-full border border-white/20 px-6 py-3 transition-colors hover:border-lime">
          Learn more
        </button>
      </motion.div>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {cards.map(({ icon: Icon, title }) => (
          <motion.div
            key={title}
            variants={pop}
            whileHover={{ y: -6 }}
            transition={m.spring}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <Icon className="mb-6 text-lime" size={24} />
            <p className="font-bold">{title}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ---------- Contrast ---------- */
function ContrastBlock({ className }) {
  const { colors: c } = useTheme();
  const checks = [
    ["Text on background", c.paper, c.ink, 4.5],
    ["Accent on background", c.accent, c.ink, 3],
    ["Button text on accent", c.ink, c.accent, 4.5],
  ];
  const lightBg = luminance(c.ink) > 0.4;

  return (
    <Block
      className={className}
      title="04 · Accessibility check"
      note="WCAG asks for 4.5:1 on body text and 3:1 on large text and UI. A pretty palette that fails this is hard to read."
    >
      <div className="space-y-3">
        {checks.map(([label, fg, bg, min]) => {
          const ratio = contrast(fg, bg);
          const pass = ratio >= min;
          return (
            <div key={label} className="flex items-center justify-between gap-3">
              <span className="text-sm">{label}</span>
              <span
                className={`flex shrink-0 items-center gap-2 font-mono text-sm ${
                  pass ? "text-lime" : "text-paper/60"
                }`}
              >
                {ratio.toFixed(2)}:1
                {pass ? <Check size={16} /> : <TriangleAlert size={16} />}
              </span>
            </div>
          );
        })}
      </div>
      {lightBg && (
        <p className="mt-4 flex gap-2 text-sm text-paper/60">
          <TriangleAlert size={16} className="mt-0.5 shrink-0" />
          Light backgrounds are not fully supported yet. Borders and overlays still assume
          a dark background.
        </p>
      )}
    </Block>
  );
}

/* ---------- Export ---------- */
function ExportBlock({ className }) {
  const { colors: c, font: f, motion: m } = useTheme();
  const [tab, setTab] = useState("css");
  const [copied, setCopied] = useState(false);

  const fam = (n) => encodeURIComponent(n).replace(/%20/g, "+");
  const families = [...new Set([f.heading, f.body, f.mono])];

  const outputs = {
    css: `@theme {
  --font-sans: "${f.body}", system-ui, sans-serif;
  --font-heading: "${f.heading}", system-ui, sans-serif;
  --font-mono: "${f.mono}", ui-monospace, monospace;
  --color-ink: ${c.ink};
  --color-paper: ${c.paper};
  --color-accent: ${c.accent};
}`,
    motion: `export const motionTheme = {
  spring: ${JSON.stringify(m.spring)},
  duration: ${m.duration},
  ease: ${JSON.stringify(m.ease)},
  stagger: ${m.stagger},
};`,
    fonts: `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?${families
    .map((n) => `family=${fam(n)}:wght@400;500;700`)
    .join("&")}&display=swap"
  rel="stylesheet"
/>`,
  };

  const notes = {
    css: "Paste into your index.css (Tailwind v4). Then use bg-ink, text-paper, text-accent and font-heading.",
    motion:
      "Import this and spread it into your Motion transitions so every animation shares one feel.",
    fonts:
      "Paste into your index.html head. If a font has one weight only, remove the :wght part for it.",
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(outputs[tab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <Block className={className} title="05 · Export" note={notes[tab]}>
      <div className="mb-4 flex flex-wrap gap-2">
        {[
          ["css", "Tailwind CSS"],
          ["motion", "Motion config"],
          ["fonts", "Fonts link"],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`label rounded-full border px-3 py-2 transition-colors ${
              tab === id
                ? "border-lime bg-lime !text-ink"
                : "border-white/15 hover:border-white/40"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <pre className="max-w-full overflow-x-auto rounded-2xl border border-white/10 bg-black/30 p-4 font-mono text-xs leading-relaxed">
        {outputs[tab]}
      </pre>
      <button
        onClick={copy}
        className="mt-4 flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? "Copied" : "Copy code"}
      </button>
    </Block>
  );
}

/* ---------- Page ---------- */
export default function ThemeStudio() {
  const t = useTheme();
  const [replay, setReplay] = useState(0);

    const { copied, copy } = useCopy();

  useEffect(() => {
    setReplay((r) => r + 1);
  }, [t.motionId]);

  return (
    <main className="px-6 pt-28 pb-24 md:px-16 lg:pt-32">
      <header className="mb-8 lg:mb-12">
        <p className="label mb-4">
          <span className="text-lime">Module 01</span> — Theme
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Theme studio
        </h1>
        <p className="mt-4 max-w-xl text-lg text-paper/60">
          Pick a palette, a font pair and a motion style. The whole site updates
          instantly. Export it when it feels right.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() =>
              copy(
                absoluteLink(
                  "/theme",
                  themeToParams({ colors: t.colors, font: t.font, motionId: t.motionId })
                )
              )
            }
            className="label flex items-center gap-2 rounded-full border border-accent bg-accent px-4 py-2.5 !text-ink"
          >
            {copied ? <Check size={14} /> : <Link2 size={14} />}
            {copied ? "Copied" : "Copy theme link"}
          </button>
          <button
            onClick={t.reset}
            className="label flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 transition-colors hover:border-lime hover:text-lime"
          >
            <RotateCcw size={14} /> Reset to default
          </button>
        </div>
      </header>

      <SharedThemeBanner />

      {/* Mobile: one column, reordered with `order`. Desktop: controls left, output right. */}
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[400px_minmax(0,1fr)] lg:items-start">
        <MiniPreview />

        <div className="min-w-0 max-lg:contents lg:space-y-6">
          <PaletteBlock className="max-lg:order-2" />
          <FontBlock className="max-lg:order-2" />
          <MotionBlock className="max-lg:order-2" />
        </div>

        <div className="no-scrollbar min-w-0 max-lg:contents lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:space-y-6 lg:overflow-y-auto lg:pr-1">
          <div className="min-w-0 max-lg:order-3">
            <div className="mb-3 flex justify-end">
              <button
                onClick={() => setReplay((r) => r + 1)}
                className="label flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 transition-colors hover:border-lime hover:text-lime"
              >
                <Play size={14} /> Replay
              </button>
            </div>
            <Preview replay={replay} />
          </div>
          <ContrastBlock className="max-lg:order-4" />
          <ExportBlock className="max-lg:order-5" />
        </div>
      </div>
    </main>
  );
}
