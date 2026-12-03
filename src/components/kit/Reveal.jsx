import { motion } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

export default function Reveal({ children, delay = 0, y = 32 }) {
  const { tween } = useMotionTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ ...tween, delay }}
    >
      {children}
    </motion.div>
  );
}
