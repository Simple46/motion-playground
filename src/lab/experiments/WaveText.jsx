import { useEffect, useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";

const TEXT = "RIDE THE WAVE";

function Letter({ char, line, boost, params }) {
  const ref = useRef(null);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const opacity = useMotionValue(1);

  useAnimationFrame((time) => {
    const el = ref.current;
    if (!el || !line.current) return;

    const { amplitude, wavelength, speed } = params.current;
    const amp = amplitude * (1 + boost.get());
    const x = el.offsetLeft + el.offsetWidth / 2;
    const phase = (x / wavelength) * Math.PI * 2 - (time / 1000) * speed;

    y.set(Math.sin(phase) * amp);
    // the slope of the wave tells the letter how far to lean
    rotate.set(
      Math.atan(Math.cos(phase) * amp * ((Math.PI * 2) / wavelength)) * (180 / Math.PI)
    );
    opacity.set(0.55 + 0.45 * ((Math.sin(phase) + 1) / 2));
  });

  return (
    <motion.span ref={ref} style={{ y, rotate, opacity }} className="inline-block">
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

export default function WaveText({
  amplitude = 50,
  wavelength = 360,
  speed = 2.4,
  stir = 1.5,
  demo = false,
}) {
  const line = useRef(null);
  const energy = useRef(0);
  const boost = useMotionValue(0);

  const params = useRef({ amplitude, wavelength, speed, stir });
  useEffect(() => {
    params.current = { amplitude, wavelength, speed, stir };
  });

  // stirring fades away on its own
  useAnimationFrame(() => {
    energy.current *= 0.95;
    boost.set(energy.current);
  });

  // demo mode: a pretend hand stirs now and then
  useEffect(() => {
    if (!demo) return undefined;
    const id = setInterval(() => {
      energy.current = Math.min(energy.current + 1.2, 3);
    }, 2000);
    return () => clearInterval(id);
  }, [demo]);

  return (
    <div
      onPointerMove={(e) => {
        if (demo) return;
        const movement = Math.abs(e.movementX) + Math.abs(e.movementY);
        energy.current = Math.min(
          energy.current + movement * 0.004 * params.current.stir,
          3
        );
      }}
      className="@container grid h-full w-full place-items-center overflow-hidden"
    >
      <div
        ref={line}
        aria-label={TEXT}
        className="relative text-[clamp(1.6rem,8.5cqw,5rem)] font-bold tracking-tight whitespace-nowrap text-accent"
      >
        {TEXT.split("").map((char, i) => (
          <Letter key={i} char={char} line={line} boost={boost} params={params} />
        ))}
      </div>

      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Move over it to stir the wave
        </p>
      )}
    </div>
  );
}
