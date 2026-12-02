import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Palette } from "lucide-react";
import { useGoTo } from "../context/PageTransition";

const sections = [
  { id: "micro", label: "Micro" },
  { id: "scroll", label: "Scroll" },
  { id: "layout", label: "Layout" },
  { id: "loading", label: "Loading" },
  { id: "physics", label: "Physics" },
  { id: "control", label: "Control" },
];

const linkCls =
  "label px-2.5 py-1.5 rounded-full hover:bg-white/10 hover:text-paper transition-colors whitespace-nowrap";

export default function Navbar() {
  const goTo = useGoTo();
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  const handle = (e, id, label) => {
    e.preventDefault();
    goTo(id, label);
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
      className="no-scrollbar fixed top-4 left-1/2 z-50 flex max-w-[94vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-ink/70 px-2 py-1.5 backdrop-blur-md"
    >
      {onHome ? (
        <a
          href="#top"
          onClick={(e) => handle(e, "top", "Top")}
          className="hidden px-3 py-1 text-sm font-bold text-lime sm:block"
        >
          MP
        </a>
      ) : (
        <Link
          to="/"
          className="hidden px-3 py-1 text-sm font-bold text-lime sm:block"
        >
          MP
        </Link>
      )}

      {onHome &&
        sections.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={(e) => handle(e, l.id, l.label)}
            className={linkCls}
          >
            {l.label}
          </a>
        ))}

      {onHome && <span className="mx-1 h-4 w-px bg-white/15" />}

      {!onHome && (
        <Link to="/" className={linkCls}>
          Showcase
        </Link>
      )}
      <Link
        to="/theme"
        className={`${linkCls} flex items-center gap-1.5 ${
          pathname === "/theme" ? "!text-lime" : ""
        }`}
      >
        <Palette size={12} /> Theme
      </Link>
    </motion.nav>
  );
}
