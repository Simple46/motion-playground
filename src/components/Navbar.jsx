import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import {
  FlaskConical,
  Gamepad2,
  Gift,
  LayoutGrid,
  LayoutTemplate,
  Palette,
  PanelsTopLeft,
  SlidersHorizontal,
} from "lucide-react";
import { useGoTo } from "../context/PageTransition";

const sections = [
  { id: "micro", label: "Micro" },
  { id: "scroll", label: "Scroll" },
  { id: "layout", label: "Layout" },
  { id: "loading", label: "Loading" },
  { id: "physics", label: "Physics" },
  { id: "control", label: "Control" },
];

const routes = [
  { to: "/theme", label: "Theme", icon: Palette },
  { to: "/components", label: "Components", icon: LayoutGrid },
  { to: "/templates", label: "Templates", icon: LayoutTemplate },
  { to: "/playground", label: "Springs", icon: SlidersHorizontal },
  { to: "/lab", label: "Lab", icon: FlaskConical },
  { to: "/cards", label: "Cards", icon: Gift },
  { to: "/arcade", label: "Arcade", icon: Gamepad2 },
  { to: "/studio", label: "Studio", icon: PanelsTopLeft },
];

const linkClass =
  "label whitespace-nowrap rounded-full px-2.5 py-1.5 transition-colors hover:bg-white/10 hover:text-paper";

export default function Navbar() {
  const goTo = useGoTo();
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  const handleSection = (e, id, label) => {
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
      <Link to="/" className="hidden px-3 py-1 text-sm font-bold text-accent sm:block">
        MP
      </Link>

      {onHome ? (
        <>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => handleSection(e, s.id, s.label)}
              className={linkClass}
            >
              {s.label}
            </a>
          ))}
          <span className="mx-1 h-4 w-px bg-white/15" />
        </>
      ) : (
        <Link to="/" className={linkClass}>
          Showcase
        </Link>
      )}

      {routes.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          className={`${linkClass} flex items-center gap-1.5 ${
            pathname.startsWith(to) ? "!text-accent" : ""
          }`}
        >
          <Icon size={12} /> {label}
        </Link>
      ))}
    </motion.nav>
  );
}
