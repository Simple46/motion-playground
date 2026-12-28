import { motion } from "motion/react";
import { ANIMATIONS, FEELS, HOVERS, sectionTitle } from "../model";
import Coach from "./Coach";
import { Group } from "./Field";

const bars = ["w-3/4", "w-1/2", "w-2/3"];
const loop = { duration: 1.8, repeat: Infinity, repeatDelay: 0.7, times: [0, 0.45, 1] };

const effects = {
  "fade-up": { opacity: [0, 1, 1], y: [14, 0, 0] },
  slide: { opacity: [0, 1, 1], x: [-24, 0, 0] },
  zoom: { opacity: [0, 1, 1], scale: [0.8, 1, 1] },
  blur: { opacity: [0, 1, 1], filter: ["blur(8px)", "blur(0px)", "blur(0px)"] },
};

// a tiny looping picture of what each animation does
function MiniDemo({ type }) {
  const bar = "h-2 rounded-full bg-accent";

  if (type === "none") {
    return (
      <div className="space-y-2">
        {bars.map((w) => (
          <div key={w} className={`${bar} ${w}`} />
        ))}
      </div>
    );
  }

  if (type === "stagger") {
    return (
      <div className="space-y-2">
        {bars.map((w, i) => (
          <motion.div
            key={w}
            className={`${bar} ${w}`}
            animate={{ opacity: [0, 1, 1], y: [10, 0, 0] }}
            transition={{ ...loop, delay: i * 0.18 }}
          />
        ))}
      </div>
    );
  }

  return (
    <motion.div animate={effects[type]} transition={loop} className="space-y-2">
      {bars.map((w) => (
        <div key={w} className={`${bar} ${w}`} />
      ))}
    </motion.div>
  );
}

function Option({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl border p-3 text-left transition-colors ${
        active ? "border-accent" : "border-paper/10 hover:border-paper/30"
      }`}
    >
      {children}
    </button>
  );
}

export default function StepAnimation({ studio }) {
  const { project, setLook, setSection } = studio;
  const look = project.look;
  const groups = project.pages
    .map((page) => ({ page, sections: page.sections.filter((s) => s.visible) }))
    .filter((group) => group.sections.length > 0);

  return (
    <div className="space-y-5">
      <Coach title="Motion should help, not distract">
        <p>
          Animations make a page feel alive and show visitors where to look. Too many make
          it feel busy and slow.
        </p>
        <p>
          A good rule: one calm animation for the whole page, and "one by one" only for
          lists. The preview on the right is playing right now.
        </p>
        <p>
          People who switch on "reduce motion" on their phone automatically see everything
          with no animation.
        </p>
      </Coach>

      <Group title="The animations">
        <div className="grid grid-cols-2 gap-2">
          {ANIMATIONS.map((a) => (
            <div key={a.id} className="rounded-2xl border border-paper/10 p-3">
              <div className="mb-3 grid h-14 content-center overflow-hidden">
                <MiniDemo type={a.id} />
              </div>
              <p className="text-sm font-bold">{a.name}</p>
              <p className="mt-1 text-xs text-paper/50">{a.text}</p>
            </div>
          ))}
        </div>
      </Group>

      <Group title="Animation for each section">
        <div className="space-y-6">
          {groups.map(({ page, sections }) => (
            <div key={page.id} className="space-y-4">
              <p className="label text-accent">{page.title} page</p>
              {sections.map((s) => (
                <div key={s.id}>
                  <p className="mb-2 text-sm font-bold">{sectionTitle(s)}</p>
                  <div className="flex flex-wrap gap-2">
                    {ANIMATIONS.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setSection(page.id, s.id, { animation: a.id })}
                        aria-pressed={s.animation === a.id}
                        className={`label rounded-full border px-3 py-1.5 transition-colors ${
                          s.animation === a.id
                            ? "border-accent bg-accent !text-ink"
                            : "border-paper/15 hover:border-accent hover:text-accent"
                        }`}
                      >
                        {a.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Group>

      <Group title="How the motion feels">
        <p className="text-xs text-paper/50">
          This sets the speed and bounce of every animation, using real spring physics.
        </p>
        <div className="grid grid-cols-2 gap-2">
          {FEELS.map((f) => (
            <Option
              key={f.id}
              active={look.feel === f.id}
              onClick={() => setLook({ feel: f.id })}
            >
              <span className="block text-sm font-bold">{f.name}</span>
              <span className="text-xs text-paper/50">{f.note}</span>
            </Option>
          ))}
        </div>
      </Group>

      <Group title="When someone points at a card or button">
        <div className="grid grid-cols-3 gap-2">
          {HOVERS.map((h) => (
            <Option
              key={h.id}
              active={look.hover === h.id}
              onClick={() => setLook({ hover: h.id })}
            >
              <span className="block text-sm font-bold">{h.name}</span>
            </Option>
          ))}
        </div>
        <p className="text-xs text-paper/50">
          {HOVERS.find((h) => h.id === look.hover)?.text}
        </p>
      </Group>
    </div>
  );
}
