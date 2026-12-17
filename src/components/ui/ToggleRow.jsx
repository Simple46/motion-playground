import { motion } from "motion/react";

export default function ToggleRow({ label, hint, value, onChange }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <span className="font-bold">{label}</span>
        <button
          type="button"
          role="switch"
          aria-checked={value}
          aria-label={label}
          onClick={() => onChange(!value)}
          className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
            value ? "justify-end bg-accent" : "justify-start bg-paper/15"
          }`}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="h-5 w-5 rounded-full bg-ink"
          />
        </button>
      </div>
      {hint && <p className="mt-2 text-sm text-paper/50">{hint}</p>}
    </div>
  );
}
