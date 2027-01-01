/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";
import { createFireworks } from "../fireworks";
import { readColors } from "../gl";
import {
  burstSound,
  launchSound,
  speak,
  stopSpeaking,
  tickSound,
} from "../celebrationSound";
import SoundToggle from "../SoundToggle";

const GOLD = "#f5c451";
const FINALE = [2300, 2450, 2600]; // three quick rockets to finish
const SPEAK_AT = 3900; // the voice comes in after the last bang
const rand = (min, max) => min + Math.random() * (max - min);

export default function NewYearCountdown({
  from = 5,
  tick = 0.8,
  burstSize = 1,
  year = 2027,
  demo = false,
}) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const fireworks = useRef(null);
  const quiet = useRef(demo);
  const [started, setStarted] = useState(demo); // a tap is needed first, so the browser allows sound
  const [count, setCount] = useState(from);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const hooks = quiet.current ? {} : { onLaunch: launchSound, onBurst: burstSound };
    const fw = createFireworks(canvas.current, hooks);
    const { accent, paper } = readColors();
    fw.set({ colors: [accent, paper, GOLD] });
    fireworks.current = fw;

    const observer = new ResizeObserver(() => fw.resize());
    observer.observe(stage.current);
    fw.resize();

    return () => {
      observer.disconnect();
      fw.destroy();
      fireworks.current = null;
    };
  }, []);

  useEffect(() => {
    fireworks.current?.set({ size: burstSize });
  }, [burstSize]);

  // the whole show: count down, then fireworks, then the voice
  useEffect(() => {
    setCount(from);
    if (!started) return undefined;

    const timers = [];
    let n = from;
    if (!demo) tickSound();

    const celebrate = () => {
      const el = stage.current;
      const launch = () =>
        fireworks.current?.launch(
          el.clientWidth * rand(0.12, 0.88),
          el.clientHeight * rand(0.1, 0.5)
        );

      for (let i = 0; i < 6; i += 1) timers.push(setTimeout(launch, i * 380));
      FINALE.forEach((ms) => timers.push(setTimeout(launch, ms)));

      if (demo) timers.push(setTimeout(() => setRun((r) => r + 1), 6500));
      else timers.push(setTimeout(() => speak("Happy New Year!"), SPEAK_AT));
    };

    const id = setInterval(() => {
      n -= 1;
      setCount(n);

      if (n <= 0) {
        clearInterval(id);
        celebrate();
      } else if (!demo) {
        tickSound();
      }
    }, tick * 1000);

    return () => {
      clearInterval(id);
      timers.forEach(clearTimeout);
      stopSpeaking();
    };
  }, [from, tick, demo, run, started]);

  const done = started && count <= 0;
  const digits = String(year).split("");

  const press = () => {
    if (demo) return;
    if (!started) setStarted(true);
    else setRun((r) => r + 1);
  };

  return (
    <div
      ref={stage}
      role="button"
      tabIndex={0}
      aria-label={started ? "Replay the countdown" : "Start the countdown"}
      onClick={press}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        press();
      }}
      className="@container relative grid h-full w-full cursor-pointer place-items-center overflow-hidden outline-none"
    >
      <canvas
        ref={canvas}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <svg
        viewBox="0 0 100 100"
        aria-hidden
        className="absolute aspect-square h-[78%] -rotate-90"
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          strokeWidth="0.6"
          className="stroke-paper/15"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="stroke-accent"
          initial={false}
          animate={{ pathLength: done ? 1 : (from - count) / from }}
          transition={{ duration: count === from ? 0.4 : tick, ease: "linear" }}
        />
      </svg>

      <div className="relative text-center">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div key="idle" exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <Play size={30} className="mx-auto mb-3 text-accent" />
              <p className="font-mono text-[clamp(0.6rem,2.4cqw,0.85rem)] tracking-[0.4em] text-paper/70 uppercase">
                Tap to start
              </p>
            </motion.div>
          ) : done ? (
            <motion.div key="year" exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="font-mono text-[clamp(0.6rem,2.4cqw,0.85rem)] tracking-[0.4em] text-accent uppercase"
              >
                Happy New Year
              </motion.p>
              <div
                aria-label={String(year)}
                className="mt-2 flex justify-center text-[clamp(2.5rem,17cqw,8rem)] leading-none font-bold tracking-tighter text-paper"
              >
                {digits.map((digit, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "60%", opacity: 0, filter: "blur(8px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    transition={{
                      type: "spring",
                      stiffness: 140,
                      damping: 16,
                      delay: i * 0.09,
                    }}
                    className="inline-block"
                  >
                    {digit}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="count"
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.2 }}
            >
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={count}
                  initial={{ y: "55%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-55%", opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(3rem,26cqw,11rem)] leading-none font-bold tracking-tighter text-paper tabular-nums"
                >
                  {count}
                </motion.span>
              </AnimatePresence>
              <p className="mt-2 font-mono text-[clamp(0.55rem,2cqw,0.8rem)] tracking-[0.4em] text-paper/50 uppercase">
                Until midnight
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!demo && <SoundToggle />}
      {!demo && started && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Tap to replay
        </p>
      )}
    </div>
  );
}
