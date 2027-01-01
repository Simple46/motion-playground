import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const rand = (min, max) => min + Math.random() * (max - min);
let lanternCount = 0;

export default function SkyLanterns({ rate = 0.5, rise = 14, glow = 0.8, demo = false }) {
  const stage = useRef(null);
  const timers = useRef([]);
  const latest = useRef({ rise });
  const [lanterns, setLanterns] = useState([]);

  useEffect(() => {
    latest.current = { rise };
  });

  // `from` is the starting height as a percentage of the stage
  const release = (x = rand(8, 92), from = -8) => {
    lanternCount += 1;
    const id = lanternCount;

    setLanterns((all) => [
      ...all.slice(-23),
      {
        id,
        x,
        from,
        size: rand(34, 58),
        dur: latest.current.rise * rand(0.8, 1.25) * ((115 - from) / 123),
        sway: rand(3, 5),
        amp: rand(10, 26),
      },
    ]);
  };

  useEffect(() => {
    const pending = timers.current;
    [20, 40, 60, 30].forEach((from, i) =>
      pending.push(setTimeout(() => release(rand(10, 90), from), i * 150))
    );
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (rate <= 0) return undefined;
    const id = setInterval(() => release(), 1000 / rate);
    return () => clearInterval(id);
  }, [rate]);

  return (
    <div
      ref={stage}
      onPointerDown={(e) => {
        if (demo) return;
        const rect = stage.current.getBoundingClientRect();
        release(
          ((e.clientX - rect.left) / rect.width) * 100,
          (1 - (e.clientY - rect.top) / rect.height) * 100 - 4
        );
      }}
      className="relative h-full w-full cursor-pointer touch-none overflow-hidden"
    >
      {lanterns.map((l) => (
        <motion.div
          key={l.id}
          initial={{ bottom: `${l.from}%`, opacity: 0, scale: 1 }}
          animate={{
            bottom: [`${l.from}%`, "115%"],
            opacity: [0, 1, 1, 0],
            scale: [1, 0.55],
          }}
          transition={{
            bottom: { duration: l.dur, ease: "linear" },
            opacity: { duration: l.dur, times: [0, 0.08, 0.75, 1], ease: "linear" },
            scale: { duration: l.dur, ease: "linear" },
          }}
          onAnimationComplete={() =>
            setLanterns((all) => all.filter((x) => x.id !== l.id))
          }
          style={{ left: `${l.x}%` }}
          className="pointer-events-none absolute"
        >
          <motion.div
            animate={{ x: [-l.amp, l.amp] }}
            transition={{
              duration: l.sway,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="relative -translate-x-1/2"
            style={{ width: l.size }}
          >
            <div
              aria-hidden
              className="absolute -inset-[70%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,179,71,0.45), transparent 62%)",
                opacity: glow,
              }}
            />
            <motion.div
              animate={{ opacity: [0.88, 1, 0.9, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                height: l.size * 1.2,
                background: "linear-gradient(to top, #ff8a1f, #ffd27a 70%, #fff1c9)",
                borderRadius: "18% 18% 10% 10% / 14% 14% 10% 10%",
                boxShadow: `0 0 ${l.size * 0.6}px rgba(255,170,60,${0.5 * glow})`,
              }}
              className="relative border-t border-black/20"
            />
          </motion.div>
        </motion.div>
      ))}

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Tap the sky to release a lantern
        </p>
      )}
    </div>
  );
}
