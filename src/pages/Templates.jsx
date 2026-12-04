import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { templates } from "../data/templates";
import { useMotionTheme } from "../hooks/useMotionTheme";

const THUMB_SCALE = 0.3;

function Thumbnail({ Component }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: "200px" });

  return (
    <div
      ref={ref}
      className="relative h-56 overflow-hidden border-b border-paper/10 bg-ink"
    >
      {visible && (
        <div
          ref={(el) => el?.setAttribute("inert", "")} // not focusable or clickable
          style={{
            width: 1200,
            transform: `scale(${THUMB_SCALE})`,
            transformOrigin: "top left",
          }}
          className="pointer-events-none absolute top-0 left-0"
        >
          <Component />
        </div>
      )}
    </div>
  );
}

export default function Templates() {
  const { spring, tween, stagger } = useMotionTheme();

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-12">
        <p className="label mb-4">
          <span className="text-accent">Module 03</span> — Templates
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          Templates
        </h1>
        <p className="mt-4 max-w-xl text-lg text-paper/60">
          Full landing pages that wear your theme. Preview them on desktop and mobile,
          then export every file.
        </p>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-3">
        {templates.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...tween, delay: i * stagger }}
          >
            <motion.div whileHover={{ y: -6 }} transition={spring}>
              <Link
                to={`/templates/${t.id}`}
                className="group block overflow-hidden rounded-3xl border border-paper/10 bg-paper/[0.02] transition-colors hover:border-accent"
              >
                <Thumbnail Component={t.Component} />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="label mb-2">{t.type}</p>
                      <h2 className="text-2xl font-bold tracking-tight">{t.name}</h2>
                    </div>
                    <ArrowUpRight
                      className="text-paper/40 transition-colors group-hover:text-accent"
                      size={24}
                    />
                  </div>
                  <p className="mt-3 text-paper/60">{t.blurb}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {t.tags.map((tag) => (
                      <span
                        key={tag}
                        className="label rounded-full border border-paper/10 px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
