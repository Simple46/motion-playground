import { motion } from "motion/react";

export default function SectionHeader({ index, title, blurb }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14"
    >
      <p className="label mb-4">
        <span className="text-lime">{index}</span> — Section
      </p>
      <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
        {title}
      </h2>
      {blurb && <p className="mt-4 max-w-xl text-paper/60 text-lg">{blurb}</p>}
    </motion.div>
  );
}
