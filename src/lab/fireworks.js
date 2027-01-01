// A tiny fireworks engine shared by the celebration experiments.
// Rockets fly up, burst into two-tone rings, and the sparks fall with drag and gravity.
// `hooks` lets a page react to each launch and burst, which is how the sounds are played.

const rand = (min, max) => min + Math.random() * (max - min);

export function createFireworks(canvas, hooks = {}) {
  const ctx = canvas.getContext("2d");
  const state = {
    w: 0,
    h: 0,
    sparks: [],
    rockets: [],
    frame: 0,
    last: 0,
    opts: { colors: ["#ffffff"], gravity: 1, size: 1, trail: 0.22 },
  };

  const pan = (x) => (x / Math.max(state.w, 1)) * 2 - 1; // -1 is the left edge, 1 is the right

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    state.w = canvas.clientWidth;
    state.h = canvas.clientHeight;
    canvas.width = Math.floor(state.w * ratio);
    canvas.height = Math.floor(state.h * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const pick = () =>
    state.opts.colors[Math.floor(Math.random() * state.opts.colors.length)];

  const explode = (x, y) => {
    const { size } = state.opts;
    const first = pick();
    const second = pick();
    const count = Math.round(60 * size + 30);

    hooks.onBurst?.(pan(x), size);

    // a short white flash at the centre
    state.sparks.push({
      x,
      y,
      vx: 0,
      vy: 0,
      life: 0.18,
      max: 0.18,
      color: "#ffffff",
      r: 16 * size,
    });

    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + rand(-0.04, 0.04);
      const inner = i % 3 === 0; // a smaller ring inside gives the burst depth
      const speed = (inner ? 150 : 260) * size * rand(0.9, 1);
      const life = rand(1.1, 1.8);

      state.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life,
        max: life,
        color: i % 2 ? first : second,
        r: rand(1.2, 2.2),
      });
    }
  };

  const step = (dt) => {
    const drag = Math.exp(-2.4 * dt);

    state.rockets = state.rockets.filter((rocket) => {
      rocket.y += rocket.vy * dt;
      if (rocket.y > rocket.ty) return true;
      explode(rocket.x, rocket.y);
      return false;
    });

    state.sparks = state.sparks.filter((s) => {
      s.life -= dt;
      s.vx *= drag;
      s.vy = s.vy * drag + 90 * state.opts.gravity * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      return s.life > 0;
    });
  };

  const draw = () => {
    // fade what is already there, so every spark leaves a trail
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = `rgba(0, 0, 0, ${state.opts.trail})`;
    ctx.fillRect(0, 0, state.w, state.h);

    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffffff";
    state.rockets.forEach((rocket) => {
      ctx.beginPath();
      ctx.arc(rocket.x, rocket.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    state.sparks.forEach((s) => {
      const alpha = Math.max(0, s.life / s.max);
      ctx.globalAlpha = alpha * alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (0.5 + 0.5 * alpha), 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
  };

  const loop = (now) => {
    const dt = Math.min((now - state.last) / 1000, 0.033);
    state.last = now;
    step(dt);
    draw();

    if (state.rockets.length || state.sparks.length) {
      state.frame = requestAnimationFrame(loop);
    } else {
      state.frame = 0;
      ctx.clearRect(0, 0, state.w, state.h);
    }
  };

  const start = () => {
    if (state.frame) return;
    state.last = performance.now();
    state.frame = requestAnimationFrame(loop);
  };

  return {
    resize,
    set: (opts) => Object.assign(state.opts, opts),
    // a rocket from the bottom that bursts at the given height
    launch: (x, targetY) => {
      const top = Math.max(24, Math.min(targetY, state.h - 80));
      state.rockets.push({ x, y: state.h, ty: top, vy: -(state.h - top) / 0.85 });
      hooks.onLaunch?.(pan(x));
      start();
    },
    burst: (x, y) => {
      explode(x, y);
      start();
    },
    destroy: () => {
      cancelAnimationFrame(state.frame);
      state.frame = 0;
      state.rockets = [];
      state.sparks = [];
    },
  };
}
