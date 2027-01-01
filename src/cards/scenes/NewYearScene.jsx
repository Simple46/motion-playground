import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createFireworks } from "../../lab/fireworks";
import {
  burstSound,
  launchSound,
  speak,
  stopSpeaking,
  tickSound,
} from "../../lab/celebrationSound";

const GOLD = "#f5c451";
const rand = (min, max) => min + Math.random() * (max - min);

// in November and December the card is about the year that is coming
const newYear = () => {
  const now = new Date();
  return now.getMonth() >= 10 ? now.getFullYear() + 1 : now.getFullYear();
};

export default function NewYearScene({ card, accent, phase, quiet, greeting, onDone }) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const fireworks = useRef(null);
  const loud = useRef(false);
  const [count, setCount] = useState(3);

  useEffect(() => {
    loud.current = !quiet && phase === "ritual"; // the fireworks go quiet while the message is being read
  });

  useEffect(() => {
    const fw = createFireworks(canvas.current, {
      onLaunch: (pan) => loud.current && launchSound(pan),
      onBurst: (pan, size) => loud.current && burstSound(pan, size),
    });
    fw.set({ colors: [accent, "#ffffff", GOLD] });
    fireworks.current = fw;

    const observer = new ResizeObserver(() => fw.resize());
    observer.observe(stage.current);
    fw.resize();

    return () => {
      observer.disconnect();
      fw.destroy();
    };
  }, [accent]);

  // 3, 2, 1, then fireworks, then the voice
  useEffect(() => {
    const timers = [];
    let n = 3;
    if (!quiet) tickSound();

    const launch = () => {
      const el = stage.current;
      fireworks.current?.launch(
        el.clientWidth * rand(0.12, 0.88),
        el.clientHeight * rand(0.1, 0.5)
      );
    };

    const celebrate = () => {
      for (let i = 0; i < 5; i += 1) timers.push(setTimeout(launch, i * 380));
      [2000, 2150, 2300].forEach((ms) => timers.push(setTimeout(launch, ms)));
      if (card.voice && !quiet) timers.push(setTimeout(() => speak(greeting), 3400));
      timers.push(setTimeout(onDone, 3700));
    };

    const id = setInterval(() => {
      n -= 1;
      setCount(n);
      if (n > 0) {
        if (!quiet) tickSound();
      } else {
        clearInterval(id);
        celebrate();
      }
    }, 800);

    return () => {
      clearInterval(id);
      timers.forEach(clearTimeout);
      stopSpeaking();
    };
  }, []);

  // a few quiet fireworks keep going behind the message
  useEffect(() => {
    if (phase !== "open") return undefined;

    const id = setInterval(() => {
      const el = stage.current;
      fireworks.current?.launch(
        el.clientWidth * rand(0.1, 0.9),
        el.clientHeight * rand(0.08, 0.4)
      );
    }, 1600);

    return () => clearInterval(id);
  }, [phase]);

  return (
    <div ref={stage} className="absolute inset-0">
      <canvas
        ref={canvas}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {phase === "ritual" && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <AnimatePresence mode="wait">
            {count > 0 ? (
              <motion.span
                key={count}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.3 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(6rem,42cqw,14rem)] leading-none font-bold tracking-tighter text-white tabular-nums"
              >
                {count}
              </motion.span>
            ) : (
              <motion.div
                key="hny"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p
                  style={{ color: accent }}
                  className="font-mono text-[clamp(0.7rem,2.6cqw,0.9rem)] tracking-[0.4em] uppercase"
                >
                  Happy New Year
                </p>
                <p className="mt-2 text-[clamp(3rem,22cqw,9rem)] leading-none font-bold tracking-tighter text-white">
                  {newYear()}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
