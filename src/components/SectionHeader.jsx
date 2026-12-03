import { motion } from "motion/react";
import { useMotionTheme } from "../hooks/useMotionTheme";

export default function SectionHeader({ index, title, blurb }) {
  const { tween } = useMotionTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={tween}
      className="mb-14"
    >
      <p className="label mb-4">
        <span className="text-lime">{index}</span> — Section
      </p>
      <h2 className="text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
        {title}
      </h2>
      {blurb && <p className="mt-4 max-w-xl text-lg text-paper/60">{blurb}</p>}
    </motion.div>
  );
}
