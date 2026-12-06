import { motion } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const STATE_STYLE = {
  done: "border-accent bg-accent text-ink",
  active: "border-accent text-accent",
  todo: "border-paper/20 text-paper/40",
};

function Tick() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path
        d="M5 12.5 L10 17.5 L19 7"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3 }}
      />
    </svg>
  );
}

// steps: ["Cart", "Address", ...]   current: index of the active step
export default function Stepper({ steps, current }) {
  const { spring, tween } = useMotionTheme();
  const progress = steps.length > 1 ? current / (steps.length - 1) : 0;

  return (
    <div className="relative w-full px-4 pb-8">
      {/* track runs from the first circle's centre to the last */}
      <div className="absolute top-5 right-9 left-9 h-0.5 bg-paper/15">
        <motion.div
          initial={false}
          animate={{ scaleX: progress }}
          transition={tween}
          className="h-full origin-left bg-accent"
        />
      </div>

      <ol className="relative flex justify-between">
        {steps.map((label, i) => {
          const state = i < current ? "done" : i === current ? "active" : "todo";

          return (
            <li key={label} className="relative flex w-10 justify-center">
              <motion.div
                animate={{ scale: state === "active" ? 1.12 : 1 }}
                transition={spring}
                aria-current={state === "active" ? "step" : undefined}
                className={`relative grid h-10 w-10 place-items-center rounded-full border-2 bg-ink font-mono text-sm font-bold transition-colors duration-300 ${STATE_STYLE[state]}`}
              >
                {state === "done" ? <Tick /> : i + 1}

                {state === "active" && (
                  <motion.span
                    animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border border-accent"
                  />
                )}
              </motion.div>

              <span className="label absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
