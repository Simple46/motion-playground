import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Icon from "./Icon";
import { STARTERS } from "../starters";
import { PALETTES } from "../model";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const categories = ["All", ...new Set(STARTERS.map((s) => s.category).filter(Boolean))];

export default function Starters({ onPick }) {
  const { tween, stagger, spring } = useMotionTheme();
  const [category, setCategory] = useState("All");

  const visible = STARTERS.filter((s) => category === "All" || s.category === category);

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-10 max-w-2xl">
        <p className="label mb-4">
          <span className="text-accent">Studio</span> — Website builder
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Build your website
        </h1>
        <p className="mt-4 text-lg text-paper/60">
          Pick a starting point that fits your work, then make it yours: your colours,
          your fonts, your words. Download a finished website you can put online for free.
          We explain every step as you go. No code, no account.
        </p>
      </header>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`label rounded-full border px-4 py-2 transition-colors ${
              category === c
                ? "border-accent bg-accent !text-ink"
                : "border-paper/15 hover:border-accent hover:text-accent"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((starter, i) => {
          const accent = (PALETTES.find((p) => p.id === starter.palette) ?? PALETTES[0])
            .light.accent;

          return (
            <motion.button
              key={starter.id}
              type="button"
              onClick={() => onPick(starter.create())}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...tween, delay: i * stagger }}
              whileHover={{ y: -6 }}
              className="group flex min-h-[260px] flex-col justify-between rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 text-left transition-colors hover:border-accent"
            >
              <div>
                <span
                  style={{
                    background: `linear-gradient(135deg, ${accent}, color-mix(in srgb, ${accent}, black 30%))`,
                  }}
                  className="mb-5 grid h-12 w-12 place-items-center rounded-2xl text-white"
                >
                  <Icon name={starter.icon} size={22} />
                </span>
                <h2 className="text-2xl font-bold tracking-tight">{starter.name}</h2>
                <p className="mt-2 text-paper/60">{starter.text}</p>
                <p className="label mt-4">{starter.pages.join(" · ")}</p>
              </div>
              <motion.span
                transition={spring}
                className="label mt-6 flex items-center gap-2 text-accent"
              >
                Use this <ArrowRight size={13} />
              </motion.span>
            </motion.button>
          );
        })}
      </div>
    </main>
  );
}
