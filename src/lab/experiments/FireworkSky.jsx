import { useEffect, useRef } from "react";
import { createFireworks } from "../fireworks";
import { readColors } from "../gl";
import { burstSound, launchSound } from "../celebrationSound";
import SoundToggle from "../SoundToggle";

const GOLD = "#f5c451";
const rand = (min, max) => min + Math.random() * (max - min);

export default function FireworkSky({
  size = 1,
  gravity = 1,
  trail = 0.22,
  auto = 0.8,
  demo = false,
}) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const fireworks = useRef(null);
  const quiet = useRef(demo); // the small previews in the Lab grid stay silent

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
    fireworks.current?.set({ size, gravity, trail });
  }, [size, gravity, trail]);

  // a slow automatic show, with a little randomness in the timing
  useEffect(() => {
    if (auto <= 0) return undefined;

    let id;
    const next = () => {
      id = setTimeout(
        () => {
          const el = stage.current;
          fireworks.current?.launch(
            el.clientWidth * rand(0.12, 0.88),
            el.clientHeight * rand(0.1, 0.55)
          );
          next();
        },
        (1000 / auto) * rand(0.6, 1.4)
      );
    };

    next();
    return () => clearTimeout(id);
  }, [auto]);

  return (
    <div
      ref={stage}
      onPointerDown={(e) => {
        if (demo) return;
        const rect = stage.current.getBoundingClientRect();
        fireworks.current?.launch(e.clientX - rect.left, e.clientY - rect.top);
      }}
      className="relative h-full w-full cursor-crosshair touch-none overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-accent/10 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-paper/20"
      />
      <canvas
        ref={canvas}
        role="img"
        aria-label="A night sky with fireworks"
        className="absolute inset-0 h-full w-full"
      />
      {!demo && <SoundToggle />}
      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Tap the sky
        </p>
      )}
    </div>
  );
}
