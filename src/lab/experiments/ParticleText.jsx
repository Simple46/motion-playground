import { useEffect, useRef, useState } from "react";

const WORDS = ["MOTION", "HELLO", "PLAY", "WOW"];

// draw the word offscreen, then keep a point wherever a pixel is filled
function sampleWord(word, width, height, gap, family) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  let size = 200;
  ctx.font = `800 ${size}px ${family}`;
  size = Math.min((size * width * 0.84) / ctx.measureText(word).width, height * 0.55);

  ctx.font = `800 ${size}px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText(word, width / 2, height / 2);

  const { data } = ctx.getImageData(0, 0, width, height);
  const points = [];

  for (let y = 0; y < height; y += gap) {
    for (let x = 0; x < width; x += gap) {
      if (data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 128)
        points.push({ x, y });
    }
  }

  // shuffle, so a word change flies in from everywhere instead of sweeping
  for (let i = points.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j], points[i]];
  }

  return points;
}

export default function ParticleText({
  gap = 5,
  radius = 110,
  pull = 0.08,
  demo = false,
}) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const world = useRef({ particles: [], pointer: { x: -9999, y: -9999 }, w: 0, h: 0 });
  const latest = useRef({ gap, radius, pull, demo, word: WORDS[0] });
  const rebuild = useRef(() => {});
  const [wordIndex, setWordIndex] = useState(0);

  // the animation loop always reads the newest settings from here
  useEffect(() => {
    latest.current = { gap, radius, pull, demo, word: WORDS[wordIndex] };
  });

  useEffect(() => {
    const el = wrap.current;
    const cvs = canvas.current;
    const ctx = cvs.getContext("2d");

    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue("--color-accent").trim() || "#b6ff3b";
    const paper = css.getPropertyValue("--color-paper").trim() || "#f4f1ea";
    const family =
      css.getPropertyValue("--font-heading").trim() || "system-ui, sans-serif";

    // give every point a home; existing dots are reused, so words morph into each other
    const build = () => {
      const { w, h, particles } = world.current;
      if (!w || !h) return;

      const { gap: g, word } = latest.current;
      const points = sampleWord(word, w, h, g, family);

      points.forEach((p, i) => {
        const dot = particles[i] ?? {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: 0,
          vy: 0,
        };
        dot.hx = p.x;
        dot.hy = p.y;
        particles[i] = dot;
      });
      particles.length = points.length;
    };
    rebuild.current = build;

    const resize = () => {
      const w = Math.floor(el.clientWidth);
      const h = Math.floor(el.clientHeight);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      cvs.width = w * ratio;
      cvs.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      world.current.w = w;
      world.current.h = h;
      build();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    let last = performance.now();
    let frame;

    const loop = (now) => {
      const f = Math.min((now - last) / 16.67, 2); // 1 at 60fps
      last = now;

      const { particles, pointer, w, h } = world.current;
      const { radius: reach, pull: k, demo: auto, gap: g } = latest.current;

      if (auto) {
        pointer.x = w * (0.5 + 0.38 * Math.sin(now * 0.0013));
        pointer.y = h * (0.5 + 0.14 * Math.sin(now * 0.0021));
      }

      ctx.clearRect(0, 0, w, h);
      const size = Math.max(1.6, g * 0.62);
      const friction = Math.pow(0.86, f);

      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;

        // pushed away from the pointer...
        if (d2 < reach * reach) {
          const d = Math.sqrt(d2) || 1;
          const push = (1 - d / reach) * 12 * f;
          p.vx += (dx / d) * push;
          p.vy += (dy / d) * push;
        }

        // ...and pulled back to its home
        p.vx += (p.hx - p.x) * k * f;
        p.vy += (p.hy - p.y) * k * f;
        p.vx *= friction;
        p.vy *= friction;
        p.x += p.vx * f;
        p.y += p.vy * f;

        // fast dots flash in the text colour
        ctx.fillStyle = Math.abs(p.vx) + Math.abs(p.vy) > 3 ? paper : accent;
        ctx.fillRect(p.x, p.y, size, size);
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  // a new word or density means new homes
  useEffect(() => {
    rebuild.current();
  }, [gap, wordIndex]);

  return (
    <div
      ref={wrap}
      onPointerMove={(e) => {
        if (demo) return;
        const rect = wrap.current.getBoundingClientRect();
        world.current.pointer.x = e.clientX - rect.left;
        world.current.pointer.y = e.clientY - rect.top;
      }}
      onPointerLeave={() => {
        if (demo) return;
        world.current.pointer.x = -9999;
        world.current.pointer.y = -9999;
      }}
      className="relative h-full w-full touch-none overflow-hidden"
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label={`The word ${WORDS[wordIndex]} made of particles`}
        className="absolute inset-0 h-full w-full"
      />

      {!demo && (
        <button
          type="button"
          onClick={() => setWordIndex((i) => (i + 1) % WORDS.length)}
          className="label absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-paper/20 bg-ink/70 px-5 py-2.5 backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
        >
          Change word
        </button>
      )}
    </div>
  );
}
