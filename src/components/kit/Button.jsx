import { motion } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const variants = {
  primary: "bg-accent text-ink",
  outline: "border border-paper/25 text-paper hover:border-accent",
};

export default function Button({ variant = "primary", children, ...props }) {
  const { spring } = useMotionTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={spring}
      className={`rounded-full px-6 py-3 font-bold ${variants[variant]}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
