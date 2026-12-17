import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionTemplate, useMotionValue } from "motion/react";
import { Moon, Sun } from "lucide-react";

const CHIPS = ["Calm", "Bold", "Playful"];

function Scene({ dark, interactive = true }) {
  const Icon = dark ? Moon : Sun;
  const Toggle = interactive ? "button" : "div";

  return (
    <div
      className={`@container absolute inset-0 flex flex-col justify-between p-5 ${
        dark ? "bg-ink text-paper" : "bg-paper text-ink"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs tracking-widest uppercase opacity-60">
          {dark ? "Night mode" : "Day mode"}
        </span>
        <Toggle
          {...(interactive ? { type: "button", "aria-label": "Switch theme" } : {})}
          className="grid h-11 w-11 place-items-center rounded-full border border-current/30"
        >
          <Icon size={18} />
        </Toggle>
      </div>

      <div>
        <h3 className="text-[clamp(1.8rem,10cqw,5rem)] leading-none font-bold tracking-tighter">
          {dark ? "Good evening." : "Good morning."}
        </h3>
        <p className="mt-3 max-w-xs text-sm opacity-60">
          Click anywhere. The new theme grows from exactly where you click.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CHIPS.map((chip, i) => (
          <span
            key={chip}
            className={`rounded-full px-4 py-1.5 text-sm font-bold ${
              i === 0 ? "bg-accent text-ink" : "border border-current/30"
            }`}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ThemeReveal({ duration = 0.9, feather = 40, demo = false }) {
  const stage = useRef(null);
  const busy = useRef(false);
  const revealRef = useRef(() => {});
  const [dark, setDark] = useState(true);
  const [revealing, setRevealing] = useState(false);

  const radius = useMotionValue(-feather);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);

  // black = new theme shows, transparent = old theme shows. Feather is the soft edge.
  const mask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, black ${radius}px, transparent calc(${radius}px + ${feather}px))`;

  const reveal = (clientX, clientY) => {
    if (busy.current) return;
    busy.current = true;

    const rect = stage.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const farthest = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y)
    );

    cx.set(x);
    cy.set(y);
    radius.set(-feather); // starts hidden, so the soft edge never pops in
    setRevealing(true);

    animate(radius, farthest, { duration, ease: [0.65, 0, 0.35, 1] }).then(() => {
      setDark((d) => !d); // the base layer takes over, so the overlay can go
      setRevealing(false);
      busy.current = false;
    });
  };

  useEffect(() => {
    revealRef.current = reveal;
  });

  // demo mode: reveal from a random point every few seconds
  useEffect(() => {
    if (!demo) return undefined;

    const id = setInterval(() => {
      const rect = stage.current.getBoundingClientRect();
      revealRef.current(
        rect.left + rect.width * (0.2 + Math.random() * 0.6),
        rect.top + rect.height * (0.2 + Math.random() * 0.6)
      );
    }, 2600);

    return () => clearInterval(id);
  }, [demo]);

  const handleClick = (e) => {
    const button = e.target.closest?.("button");

    // keyboard activation has no pointer position, so use the button's centre
    if (e.detail === 0 && button) {
      const rect = button.getBoundingClientRect();
      reveal(rect.left + rect.width / 2, rect.top + rect.height / 2);
    } else {
      reveal(e.clientX, e.clientY);
    }
  };

  return (
    <div
      ref={stage}
      onClick={demo ? undefined : handleClick}
      className="relative h-full w-full cursor-pointer overflow-hidden"
    >
      <Scene dark={dark} />

      {revealing && (
        <motion.div
          aria-hidden
          style={{ maskImage: mask, WebkitMaskImage: mask }}
          className="pointer-events-none absolute inset-0"
        >
          <Scene dark={!dark} interactive={false} />
        </motion.div>
      )}
    </div>
  );
}
