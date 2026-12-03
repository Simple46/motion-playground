import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Code2, RotateCcw } from "lucide-react";
import CodeBlock from "../components/ui/CodeBlock";
import { kit, categories } from "../data/kit";
import { useMotionTheme } from "../hooks/useMotionTheme";
import hookSource from "../hooks/useMotionTheme.js?raw";

/* ---------- Setup ---------- */
function Setup() {
  return (
    <section className="mb-16 rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 md:p-8">
      <p className="label mb-6">Setup · 3 steps</p>

      <div className="space-y-8">
        <div>
          <p className="mb-3 font-bold">1. Install</p>
          <CodeBlock code="npm install motion lucide-react" filename="terminal" />
        </div>

        <div>
          <p className="mb-3 font-bold">2. Add your tokens</p>
          <p className="text-paper/60">
            Build your palette, fonts and motion in the{" "}
            <Link to="/theme" className="text-accent underline underline-offset-4">
              Theme studio
            </Link>
            , then paste the exported Tailwind block into your CSS.
          </p>
        </div>

        <div>
          <p className="mb-3 font-bold">3. Add the motion hook</p>
          <CodeBlock code={hookSource} filename="hooks/useMotionTheme.js" />
        </div>
      </div>
    </section>
  );
}

/* ---------- One component card ---------- */
function KitCard({ item }) {
  const { tween } = useMotionTheme();
  const [showCode, setShowCode] = useState(false);
  const [replay, setReplay] = useState(0);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={tween}
      className="overflow-hidden rounded-3xl border border-paper/10 bg-paper/[0.02]"
    >
      <header className="flex flex-wrap items-start justify-between gap-4 p-6 md:p-8">
        <div>
          <p className="label mb-2">{item.category}</p>
          <h3 className="text-3xl font-bold tracking-tight">{item.title}</h3>
          <p className="mt-2 max-w-md text-paper/60">{item.blurb}</p>
        </div>

        <div className="flex gap-2">
          {item.replayable && (
            <button
              onClick={() => setReplay((r) => r + 1)}
              className="label flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              <RotateCcw size={13} /> Replay
            </button>
          )}
          <button
            onClick={() => setShowCode((s) => !s)}
            aria-expanded={showCode}
            className={`label flex items-center gap-2 rounded-full border px-4 py-2 transition-colors ${
              showCode
                ? "border-accent bg-accent !text-ink"
                : "border-paper/15 hover:border-accent hover:text-accent"
            }`}
          >
            <Code2 size={13} /> {showCode ? "Hide code" : "View code"}
          </button>
        </div>
      </header>

      <div className="grid min-h-[220px] place-items-center border-y border-paper/10 bg-ink/40 p-8">
        <item.Demo key={replay} />
      </div>

      <div className="p-6 md:p-8">
        <p className="label mb-4">Why it works</p>
        <ul className="space-y-3">
          {item.learn.map((point) => (
            <li key={point} className="flex gap-3 text-paper/70">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence initial={false}>
        {showCode && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={tween}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 md:px-8 md:pb-8">
              <CodeBlock code={item.source} filename={item.file} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

/* ---------- Page ---------- */
export default function Components() {
  const { spring } = useMotionTheme();
  const [category, setCategory] = useState("All");

  const visible = kit.filter((k) => category === "All" || k.category === category);

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-12">
        <p className="label mb-4">
          <span className="text-accent">Module 02</span> — Components
        </p>
        <h1 className="text-5xl leading-[1.02] font-bold tracking-tight md:text-7xl">
          Components
        </h1>
        <p className="mt-4 max-w-xl text-lg text-paper/60">
          Small, themed building blocks. Play with each one, read why it works, then copy
          the real source.
        </p>
      </header>

      <div className="mx-auto max-w-4xl">
        <Setup />

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className="label relative rounded-full border border-paper/15 px-4 py-2"
            >
              {category === c && (
                <motion.span
                  layoutId="category-pill"
                  transition={spring}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className={`relative ${category === c ? "!text-ink" : ""}`}>{c}</span>
            </button>
          ))}
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <KitCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
