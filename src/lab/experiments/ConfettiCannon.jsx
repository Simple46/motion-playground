import { useEffect, useRef } from "react";
import { readColors } from "../gl";
import { popSound } from "../celebrationSound";
import SoundToggle from "../SoundToggle";

const rand = (min, max) => min + Math.random() * (max - min);

export default function ConfettiCannon({
  amount = 90,
  power = 1,
  gravity = 1,
  demo = false,
}) {
  const canvas = useRef(null);
  const fire = useRef(() => {});
  const latest = useRef({ amount, power, gravity });

  useEffect(() => {
    latest.current = { amount, power, gravity };
  });

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const { accent, paper } = readColors();
    const palette = [accent, paper, "#f5c451", "#f43f5e", "#3b82f6", "#22c55e"];

    let w = 0;
    let h = 0;
    let pieces = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.floor(w * ratio);
      el.height = Math.floor(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      const drag = Math.exp(-2.4 * dt);

      ctx.clearRect(0, 0, w, h);
      pieces = pieces.filter((p) => p.y < h + 30);

      pieces.forEach((p) => {
        p.vx *= drag;
        p.vy = p.vy * drag + 520 * latest.current.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.flip)); // the flip is what makes it flutter
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      });

      if (pieces.length) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const shoot = (x, aim) => {
      const { amount: count, power: strength } = latest.current;

      for (let i = 0; i < count; i += 1) {
        const angle = aim + rand(-0.38, 0.38);
        const speed = h * rand(1.3, 2.6) * strength;

        pieces.push({
          x,
          y: h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          rot: rand(0, 6.28),
          vr: rand(-8, 8),
          flip: rand(0, 6.28),
          vf: rand(6, 14),
          w: rand(6, 11),
          h: rand(9, 16),
          color: palette[Math.floor(Math.random() * palette.length)],
          round: Math.random() < 0.25,
        });
      }

      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };

    fire.current = () => {
      shoot(0, -Math.PI / 2 + 0.6);
      shoot(w, -Math.PI / 2 - 0.6);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  // demo mode: fire by itself, silently
  useEffect(() => {
    if (!demo) return undefined;
    const first = setTimeout(() => fire.current(), 300);
    const id = setInterval(() => fire.current(), 2600);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [demo]);

  const bang = () => {
    if (demo) return;
    fire.current();
    popSound(-0.7);
    popSound(0.7);
  };

  return (
    <div
      onPointerDown={bang}
      className="relative h-full w-full cursor-pointer touch-none overflow-hidden"
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label="Confetti"
        className="absolute inset-0 h-full w-full"
      />
      <span
        aria-hidden
        className="absolute bottom-2 left-2 h-2.5 w-9 origin-left -rotate-[60deg] rounded-full bg-paper/30"
      />
      <span
        aria-hidden
        className="absolute right-2 bottom-2 h-2.5 w-9 origin-right rotate-[60deg] rounded-full bg-paper/30"
      />
      {!demo && <SoundToggle />}
      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Tap to fire
        </p>
      )}
    </div>
  );
}
