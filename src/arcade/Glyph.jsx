/* eslint-disable react-refresh/only-export-components */
import { motion } from "motion/react";

export const COLORS = {
  red: "#f43f5e",
  blue: "#3b82f6",
  green: "#22c55e",
  yellow: "#facc15",
};
export const SHAPES = ["circle", "square", "triangle", "diamond"];

export default function Glyph({ shape, color, size = 40 }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden>
      {shape === "circle" && <circle cx="20" cy="20" r="17" fill={color} />}
      {shape === "square" && (
        <rect x="4" y="4" width="32" height="32" rx="5" fill={color} />
      )}
      {shape === "triangle" && (
        <polygon points="20,4 37,35 3,35" fill={color} strokeLinejoin="round" />
      )}
      {shape === "diamond" && <polygon points="20,2 38,20 20,38 2,20" fill={color} />}
    </svg>
  );
}

// An arrow that is not symmetric, so you can tell which way it points. It turns into place.
export function Arrow({ angle, size = 32 }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      initial={{ rotate: 0 }}
      animate={{ rotate: angle }}
      transition={{ type: "spring", stiffness: 90, damping: 14 }}
      aria-hidden
    >
      <polygon
        points="20,3 34,36 20,28 6,36"
        className="fill-accent"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
