import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const PHRASES = ["Move with purpose.", "Small details matter.", "Make it feel alive."];

export default function KineticHeadline({
  hold = 2.2,
  stagger = 0.08,
  tilt = 6,
  demo = false,
}) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % PHRASES.length);

  useEffect(() => {
    const id = setInterval(next, hold * 1000 + 900);
    return () => clearInterval(id);
  }, [hold]);

  const words = PHRASES[index].split(" ");

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Show the next line"
      onClick={demo ? undefined : next}
      onKeyDown={(e) => {
        if (demo || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        next();
      }}
      className="@container relative grid h-full w-full cursor-pointer place-items-center p-6 outline-none"
    >
      <AnimatePresence mode="wait">
        <motion.h3
          key={index}
          aria-label={PHRASES[index]}
          className="flex flex-wrap justify-center gap-x-[0.3em] text-center text-[clamp(1.8rem,10cqw,4.5rem)] leading-[1.05] font-bold tracking-tighter"
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden pb-[0.12em]"
              aria-hidden
            >
              <motion.span
                initial={{ y: "115%", rotate: tilt }}
                animate={{ y: 0, rotate: 0 }}
                exit={{
                  y: "-115%",
                  rotate: -tilt,
                  transition: {
                    duration: 0.5,
                    ease: [0.65, 0, 0.35, 1],
                    delay: i * stagger * 0.5,
                  },
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * stagger,
                }}
                className={`inline-block ${i === words.length - 1 ? "text-accent" : ""}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h3>
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2" aria-hidden>
        {PHRASES.map((_, i) => (
          <span
            key={i}
            className={`h-1 w-6 rounded-full transition-colors ${i === index ? "bg-accent" : "bg-paper/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
