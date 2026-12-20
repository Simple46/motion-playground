import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { STARTERS } from "../starters";
import { useMotionTheme } from "../../hooks/useMotionTheme";

export default function Starters({ onPick }) {
  const { tween, stagger, spring } = useMotionTheme();

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-12 max-w-2xl">
        <p className="label mb-4">
          <span className="text-accent">Studio</span> — Website builder
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Build your business website
        </h1>
        <p className="mt-4 text-lg text-paper/60">
          Pick a starting point, add your details, choose your animations, then download a
          finished website you can put online for free. We explain every step as you go.
          No code, no account.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STARTERS.map((starter, i) => (
          <motion.button
            key={starter.id}
            type="button"
            onClick={() => onPick(starter.create())}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...tween, delay: i * stagger }}
            whileHover={{ y: -6 }}
            className="group flex min-h-[200px] flex-col justify-between rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 text-left transition-colors hover:border-accent"
          >
            <div>
              <h2 className="text-2xl font-bold tracking-tight">{starter.name}</h2>
              <p className="mt-2 text-paper/60">{starter.text}</p>
            </div>
            <motion.span
              transition={spring}
              className="label mt-6 flex items-center gap-2 text-accent"
            >
              Use this <ArrowRight size={13} />
            </motion.span>
          </motion.button>
        ))}
      </div>
    </main>
  );
}
