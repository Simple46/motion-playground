import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const links = [
  { to: "/", label: "Showcase" },
  { to: "/theme", label: "Theme" },
  { to: "/components", label: "Components" },
  { to: "/templates", label: "Templates" },
  { to: "/playground", label: "Springs" },
  { to: "/lab", label: "Lab" },
  { to: "/studio", label: "Studio" },
];

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 px-6 pt-12 pb-28 md:px-16">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="text-2xl font-bold tracking-tight">Motion Playground</p>
          <p className="label mt-2">Built with Motion for React</p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="label transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://github.com/Simple46/motion-playground"
            target="_blank"
            rel="noreferrer"
            className="label flex items-center gap-1 transition-colors hover:text-accent"
          >
            GitHub <ArrowUpRight size={13} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
