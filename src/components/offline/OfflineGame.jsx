import { useCallback, useEffect, useRef } from "react";

const WIDTH = 640;
const HEIGHT = 220;
const GROUND = 184;
const SIZE = 30;
const PLAYER_X = 60;

const GRAVITY = 2400;
const JUMP_SPEED = -720;
const START_SPEED = 280;
const MAX_SPEED = 640;
const ACCELERATION = 8;
const RETRY_DELAY_MS = 450;

const STORAGE_KEY = "mp-offline-best";

/* ---------- Storage ---------- */
function readBest() {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    localStorage.setItem(STORAGE_KEY, String(score));
  } catch {
    /* storage unavailable */
  }
}

/* ---------- Game state ---------- */
function newRun(best, status = "idle") {
  return {
    status, // idle | running | over
    y: GROUND - SIZE,
    vy: 0,
    speed: START_SPEED,
    distance: 0,
    spawnIn: 1,
    obstacles: [],
    best,
    endedAt: 0,
  };
}

const scoreOf = (run) => Math.floor(run.distance / 10);

function hitsObstacle(run) {
  const pad = 4; // forgiving hitbox
  return run.obstacles.some((o) => {
    const top = GROUND - o.h;
    return (
      PLAYER_X + SIZE - pad > o.x + pad &&
      PLAYER_X + pad < o.x + o.w - pad &&
      run.y + SIZE - pad > top + pad
    );
  });
}

function step(run, dt) {
  if (run.status !== "running") return;

  run.distance += run.speed * dt;
  run.speed = Math.min(MAX_SPEED, run.speed + ACCELERATION * dt);

  // jump physics
  run.vy += GRAVITY * dt;
  run.y += run.vy * dt;
  if (run.y >= GROUND - SIZE) {
    run.y = GROUND - SIZE;
    run.vy = 0;
  }

  // obstacles
  run.spawnIn -= dt;
  if (run.spawnIn <= 0) {
    run.obstacles.push({
      x: WIDTH + 10,
      w: 18 + Math.random() * 14,
      h: 28 + Math.random() * 26,
    });
    run.spawnIn = 0.9 + Math.random() * 0.8;
  }
  run.obstacles.forEach((o) => {
    o.x -= run.speed * dt;
  });
  run.obstacles = run.obstacles.filter((o) => o.x + o.w > -10);

  // crash
  if (hitsObstacle(run)) {
    run.status = "over";
    run.endedAt = performance.now();
    const score = scoreOf(run);
    if (score > run.best) {
      run.best = score;
      saveBest(score);
    }
  }
}

/* ---------- Drawing ---------- */
function readColors() {
  const css = getComputedStyle(document.documentElement);
  const get = (name, fallback) => css.getPropertyValue(name).trim() || fallback;

  return {
    ink: get("--color-ink", "#0a0a0a"),
    paper: get("--color-paper", "#f4f1ea"),
    accent: get("--color-accent", "#b6ff3b"),
  };
}

const pad = (n) => String(n).padStart(5, "0");

function draw(ctx, run, colors) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  // ground and scrolling dashes
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = colors.paper;
  ctx.fillRect(0, GROUND, WIDTH, 2);
  const shift = run.distance % 48;
  for (let x = -shift; x < WIDTH; x += 48) ctx.fillRect(x, GROUND + 10, 14, 2);
  ctx.globalAlpha = 1;

  // obstacles
  ctx.fillStyle = colors.paper;
  run.obstacles.forEach((o) => ctx.fillRect(o.x, GROUND - o.h, o.w, o.h));

  // player
  ctx.fillStyle = colors.accent;
  ctx.fillRect(PLAYER_X, run.y, SIZE, SIZE);
  ctx.fillStyle = colors.ink;
  ctx.fillRect(PLAYER_X + 18, run.y + 8, 5, 5);

  // score
  ctx.font = "14px ui-monospace, monospace";
  ctx.textAlign = "right";
  ctx.globalAlpha = 0.6;
  ctx.fillStyle = colors.paper;
  ctx.fillText(`BEST ${pad(run.best)}   ${pad(scoreOf(run))}`, WIDTH - 16, 28);
  ctx.globalAlpha = 1;

  // messages
  ctx.textAlign = "center";
  ctx.fillStyle = colors.paper;
  if (run.status === "idle") {
    ctx.font = "bold 18px ui-monospace, monospace";
    ctx.fillText("TAP OR PRESS SPACE TO START", WIDTH / 2, 90);
  }
  if (run.status === "over") {
    ctx.font = "bold 22px ui-monospace, monospace";
    ctx.fillText("GAME OVER", WIDTH / 2, 84);
    ctx.font = "14px ui-monospace, monospace";
    ctx.globalAlpha = 0.6;
    ctx.fillText("tap to try again", WIDTH / 2, 110);
    ctx.globalAlpha = 1;
  }
}

/* ---------- Component ---------- */
export default function OfflineGame() {
  const canvasRef = useRef(null);
  const run = useRef(newRun(readBest()));

  const act = useCallback(() => {
    const current = run.current;

    if (current.status === "over" && performance.now() - current.endedAt < RETRY_DELAY_MS)
      return;

    if (current.status !== "running") {
      run.current = newRun(current.best, "running");
      return;
    }
    if (current.y >= GROUND - SIZE) current.vy = JUMP_SPEED;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // crisp on high-density screens
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = WIDTH * ratio;
    canvas.height = HEIGHT * ratio;
    ctx.scale(ratio, ratio);

    const colors = readColors();
    let last = performance.now();
    let frame;

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      step(run.current, dt);
      draw(ctx, run.current, colors);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onKey = (e) => {
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      e.preventDefault();
      if (!e.repeat) act();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [act]);

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-3">
      <canvas
        ref={canvasRef}
        onPointerDown={act}
        role="img"
        aria-label="Runner game. Press space or tap to jump over the blocks."
        style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
        className="w-full touch-none rounded-3xl border border-paper/15 bg-paper/[0.03] select-none"
      />
      <p className="label">Space / Arrow up / tap to jump</p>
    </div>
  );
}
