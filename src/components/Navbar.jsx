import { motion } from "motion/react";
import { useGoTo } from "../context/PageTransition";

const links = [
  { id: "micro", label: "Micro" },
  { id: "scroll", label: "Scroll" },
  { id: "layout", label: "Layout" },
  { id: "loading", label: "Loading" },
  { id: "physics", label: "Physics" },
  { id: "control", label: "Control" },
];

export default function Navbar() {
  const goTo = useGoTo();

  const handle = (e, id, label) => {
    e.preventDefault();
    goTo(id, label);
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 rounded-full border border-white/10 bg-ink/70 backdrop-blur-md px-2 py-1.5"
    >
      <a
        href="#top"
        onClick={(e) => handle(e, "top", "Top")}
        className="px-3 py-1 text-sm font-bold text-lime hidden sm:block"
      >
        MP
      </a>
      {links.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          onClick={(e) => handle(e, l.id, l.label)}
          className="label px-2.5 py-1.5 rounded-full hover:bg-white/10 hover:text-paper transition-colors"
        >
          {l.label}
        </a>
      ))}
    </motion.nav>
  );
}
