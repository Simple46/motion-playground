import { motion } from "motion/react";

export default function RouteFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <motion.span
        role="status"
        aria-label="Loading"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        className="h-8 w-8 rounded-full border-2 border-paper/15 border-t-accent"
      />
    </div>
  );
}
