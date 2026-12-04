import { motion } from "motion/react";
import { Asterisk } from "lucide-react";

export default function Marquee({ words, reverse = false }) {
  const row = [...words, ...words];

  return (
    <div className="overflow-hidden border-y border-white/10 py-6">
      <motion.div
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex w-max whitespace-nowrap"
      >
        {row.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-10 pr-10 text-5xl font-bold tracking-tighter text-transparent uppercase [-webkit-text-stroke:1px_rgba(244,241,234,0.4)] md:text-7xl"
          >
            {w}
            <Asterisk className="text-lime" size={40} strokeWidth={2.5} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
