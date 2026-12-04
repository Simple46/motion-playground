import { motion } from "motion/react";
import { useTheme } from "../context/ThemeContext";
import { useMotionTheme } from "../hooks/useMotionTheme";
import { motionPresets } from "../theme/presets";

export default function MotionSwitcher() {
  const { motionId, setMotionId } = useTheme();
  const { spring } = useMotionTheme();

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-ink/70 p-1.5 backdrop-blur-md">
        <span className="label hidden pr-2 pl-3 sm:block">Motion</span>

        {motionPresets.map((preset) => {
          const active = motionId === preset.id;

          return (
            <button
              key={preset.id}
              onClick={() => setMotionId(preset.id)}
              aria-pressed={active}
              className="label relative rounded-full px-3 py-1.5"
            >
              {active && (
                <motion.span
                  layoutId="switcher-pill"
                  transition={spring}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className={`relative ${active ? "!text-ink" : ""}`}>
                {preset.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
