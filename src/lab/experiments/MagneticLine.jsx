import { useEffect, useRef } from "react";

const ANCHORS = [
  [0.18, 0.3],
  [0.5, 0.18],
  [0.82, 0.32],
  [0.28, 0.72],
  [0.62, 0.78],
  [0.88, 0.7],
];
const REACH = 120; // how close the cursor must be for a magnet to pull

export default function MagneticLine({
  length = 28,
  follow = 0.3,
  magnet = 0.6,
  width = 8,
  demo = false,
}) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const latest = useRef({ length, follow, magnet, width, demo });

  useEffect(() => {
    latest.current = { length, follow, magnet, width, demo };
  });

  useEffect(() => {
    const el = wrap.current;
    const cvs = canvas.current;
    const ctx = cvs.getContext("2d");

    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue("--color-accent").trim() || "#b6ff3b";
    const paper = css.getPropertyValue("--color-paper").trim() || "#f4f1ea";

    let w = 0;
    let h = 0;
    const head = { x: 0, y: 0 };
    const chain = [];
    const glow = ANCHORS.map(() => 0);

    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = w * ratio;
      cvs.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      head.x = w / 2;
      head.y = h / 2;
      chain.length = 0;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    let frame;

    const loop = (now) => {
      const {
        length: count,
        follow: ease,
        magnet: pullStrength,
        width: size,
        demo: auto,
      } = latest.current;
      const p = pointer.current;

      // the cursor, or an idle wander so the line draws itself when nobody is there
      let tx;
      let ty;
      if (p.active && !auto) {
        tx = p.x;
        ty = p.y;
      } else {
        tx = w * (0.5 + 0.36 * Math.sin(now * 0.0011) * Math.cos(now * 0.0004));
        ty = h * (0.5 + 0.3 * Math.sin(now * 0.0016 + 1));
      }

      // magnets bend the target towards nearby anchors
      ANCHORS.forEach(([ax, ay], i) => {
        const x = ax * w;
        const y = ay * h;
        const distance = Math.hypot(x - tx, y - ty);
        const pull =
          distance < REACH ? Math.pow(1 - distance / REACH, 2) * pullStrength : 0;

        tx += (x - tx) * pull;
        ty += (y - ty) * pull;
        glow[i] += ((pull > 0.04 ? 1 : 0) - glow[i]) * 0.15;
      });

      head.x += (tx - head.x) * 0.4;
      head.y += (ty - head.y) * 0.4;

      // every point of the line chases the one in front of it
      if (chain.length === 0) chain.push({ x: head.x, y: head.y });
      while (chain.length < count) chain.push({ ...chain[chain.length - 1] });
      chain.length = count;
      chain[0].x = head.x;
      chain[0].y = head.y;
      for (let i = 1; i < count; i += 1) {
        chain[i].x += (chain[i - 1].x - chain[i].x) * ease;
        chain[i].y += (chain[i - 1].y - chain[i].y) * ease;
      }

      ctx.clearRect(0, 0, w, h);

      // anchors
      ANCHORS.forEach(([ax, ay], i) => {
        const x = ax * w;
        const y = ay * h;
        ctx.globalAlpha = 0.25 + glow[i] * 0.75;
        ctx.strokeStyle = glow[i] > 0.5 ? accent : paper;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 6 + glow[i] * 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // the line: thickest and brightest at the head, tapering away
      ctx.lineCap = "round";
      ctx.strokeStyle = accent;
      for (let i = 1; i < count - 1; i += 1) {
        const t = i / count;
        const a = chain[i - 1];
        const b = chain[i];
        const c = chain[i + 1];

        ctx.globalAlpha = 1 - t;
        ctx.lineWidth = Math.max(0.5, size * Math.pow(1 - t, 0.8));
        ctx.beginPath();
        ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = paper;
      ctx.beginPath();
      ctx.arc(head.x, head.y, Math.max(2, size * 0.4), 0, Math.PI * 2);
      ctx.fill();

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrap}
      onPointerMove={(e) => {
        const rect = wrap.current.getBoundingClientRect();
        pointer.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointer.current.active = false;
      }}
      className="relative h-full w-full touch-none overflow-hidden"
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Move near the rings
        </p>
      )}
    </div>
  );
}
