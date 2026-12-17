import { useEffect, useRef, useState } from "react";
import { createProgram, createTexture, readColors, uploadCanvas } from "../gl";

const COLS = 32;
const SUBSTEPS = 3;
const WAVE_SPEED2 = 520; // how fast ripples travel (cells² per second²)
const GRAB_STIFFNESS = 420;
const FOLD_GAIN = 30;
const SLOPE = 1.2; // how steep folds look when lit
const DEPTH = 0.0018; // fake perspective: higher parts look slightly bigger

const normalize = (v) => {
  const length = Math.hypot(...v);
  return v.map((c) => c / length);
};
const LIGHT = normalize([-0.45, -0.55, 0.7]);
const HALF = normalize([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
const FLAT_SHINE = Math.pow(HALF[2], 28);

const rand = (min, max) => min + Math.random() * (max - min);

const VERTEX = `
attribute vec2 a_pos;
attribute vec2 a_uv;
attribute vec2 a_shade;
varying vec2 v_uv;
varying float v_light;
varying float v_sheen;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
  v_uv = a_uv;
  v_light = a_shade.x;
  v_sheen = a_shade.y;
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D u_tex;
varying vec2 v_uv;
varying float v_light;
varying float v_sheen;
void main() {
  vec3 colour = texture2D(u_tex, v_uv).rgb * v_light + vec3(v_sheen);
  gl_FragColor = vec4(colour, 1.0);
}`;

// The "page" that gets draped. A grid makes the stretching easy to see.
function paintPoster(canvas, colors) {
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;

  ctx.globalAlpha = 1;
  ctx.fillStyle = colors.ink;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(
    w * 0.72,
    h * 0.3,
    0,
    w * 0.72,
    h * 0.3,
    Math.max(w, h) * 0.6
  );
  glow.addColorStop(0, colors.accent);
  glow.addColorStop(1, colors.ink);
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = colors.paper;
  ctx.lineWidth = Math.max(1, h * 0.003);
  const step = Math.round(h / 12);
  ctx.beginPath();
  for (let x = 0; x <= w; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.arc(w * 0.72, h * 0.3, Math.min(w, h) * 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = colors.paper;
  ctx.font = `800 ${h * 0.34}px ${colors.family}`;
  ctx.fillText("SILK", w * 0.06, h * 0.86);

  ctx.globalAlpha = 0.6;
  ctx.font = `500 ${h * 0.05}px ui-monospace, monospace`;
  ctx.fillText("DRAG ME", w * 0.07, h * 0.12);
}

function createSim(w, h) {
  const rows = Math.max(12, Math.min(28, Math.round((COLS * h) / w)));
  const stride = COLS + 1;
  const count = stride * (rows + 1);
  const make = () => new Float32Array(count);

  const sim = {
    w,
    h,
    rows,
    stride,
    cellW: w / COLS,
    cellH: h / rows,
    rx: make(),
    ry: make(), // rest position of each point
    dx: make(),
    dy: make(),
    vx: make(),
    vy: make(), // in-plane displacement and speed
    z: make(),
    vz: make(), // height out of the plane and its speed
    ax: make(),
    ay: make(),
    az: make(),
    data: new Float32Array(count * 6),
    indices: null,
  };

  for (let j = 0; j <= rows; j += 1) {
    for (let i = 0; i <= COLS; i += 1) {
      sim.rx[j * stride + i] = (i / COLS) * w;
      sim.ry[j * stride + i] = (j / rows) * h;
    }
  }

  const indices = [];
  for (let j = 0; j < rows; j += 1) {
    for (let i = 0; i < COLS; i += 1) {
      const a = j * stride + i;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  sim.indices = new Uint16Array(indices);

  return sim;
}

// One physics step. The border stays pinned, like silk stretched in a frame.
function step(sim, dt, p, grab) {
  const { rows, stride, rx, ry, dx, dy, vx, vy, z, vz, ax, ay, az } = sim;
  const reach2 = p.reach * p.reach;

  for (let j = 1; j < rows; j += 1) {
    for (let i = 1; i < COLS; i += 1) {
      const id = j * stride + i;
      const l = id - 1;
      const r = id + 1;
      const u = id - stride;
      const d = id + stride;

      let fx =
        -p.stiffness * dx[id] +
        WAVE_SPEED2 * (dx[l] + dx[r] + dx[u] + dx[d] - 4 * dx[id]) -
        p.damping * vx[id];
      let fy =
        -p.stiffness * dy[id] +
        WAVE_SPEED2 * (dy[l] + dy[r] + dy[u] + dy[d] - 4 * dy[id]) -
        p.damping * vy[id];

      // squeezing the cloth in-plane pushes it out of the plane: that is a fold
      const squeeze = (dx[r] - dx[l]) / 2 + (dy[d] - dy[u]) / 2;
      const fz =
        -p.stiffness * z[id] +
        WAVE_SPEED2 * (z[l] + z[r] + z[u] + z[d] - 4 * z[id]) -
        p.damping * vz[id] -
        p.folds * FOLD_GAIN * squeeze;

      if (grab) {
        const gx = rx[id] - grab.x;
        const gy = ry[id] - grab.y;
        const weight = Math.exp(-(gx * gx + gy * gy) / reach2);
        fx += weight * (GRAB_STIFFNESS * (grab.dx - dx[id]) - 30 * vx[id]);
        fy += weight * (GRAB_STIFFNESS * (grab.dy - dy[id]) - 30 * vy[id]);
      }

      ax[id] = fx;
      ay[id] = fy;
      az[id] = fz;
    }
  }

  for (let j = 1; j < rows; j += 1) {
    for (let i = 1; i < COLS; i += 1) {
      const id = j * stride + i;
      vx[id] += ax[id] * dt;
      vy[id] += ay[id] * dt;
      vz[id] += az[id] * dt;
      dx[id] += vx[id] * dt;
      dy[id] += vy[id] * dt;
      z[id] += vz[id] * dt;
    }
  }
}

// Turns the simulation into vertex data: position, texture coordinate, light and sheen
function fillVertices(sim, sheen) {
  const { w, h, rows, stride, rx, ry, dx, dy, z, cellW, cellH, data } = sim;

  for (let j = 0; j <= rows; j += 1) {
    for (let i = 0; i <= COLS; i += 1) {
      const id = j * stride + i;
      const px = rx[id] + dx[id] + (rx[id] - w / 2) * z[id] * DEPTH;
      const py = ry[id] + dy[id] + (ry[id] - h / 2) * z[id] * DEPTH;

      // slope of the surface here, from the heights of the neighbours
      const l = i > 0 ? id - 1 : id;
      const r = i < COLS ? id + 1 : id;
      const u = j > 0 ? id - stride : id;
      const d = j < rows ? id + stride : id;
      const gx = ((z[r] - z[l]) / ((r - l) * cellW)) * SLOPE;
      const gy = ((z[d] - z[u]) / (((d - u) / stride) * cellH)) * SLOPE;

      const inv = 1 / Math.sqrt(gx * gx + gy * gy + 1);
      const nx = -gx * inv;
      const ny = -gy * inv;
      const nz = inv;

      const diffuse = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
      const light = Math.min(1.7, Math.max(0.35, 1 + (diffuse - LIGHT[2]) * 1.6));
      const nh = Math.max(0, nx * HALF[0] + ny * HALF[1] + nz * HALF[2]);
      const shine = Math.max(0, Math.pow(nh, 28) - FLAT_SHINE) * sheen * 1.4;

      const o = id * 6;
      data[o] = (px / w) * 2 - 1;
      data[o + 1] = 1 - (py / h) * 2;
      data[o + 2] = rx[id] / w;
      data[o + 3] = ry[id] / h;
      data[o + 4] = light;
      data[o + 5] = shine;
    }
  }
}

export default function SilkDrag({
  reach = 200,
  stiffness = 8,
  damping = 2.2,
  folds = 1,
  sheen = 0.6,
  demo = false,
}) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const grabRef = useRef(null);
  const latest = useRef({ reach, stiffness, damping, folds, sheen, demo });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    latest.current = { reach, stiffness, damping, folds, sheen, demo };
  });

  useEffect(() => {
    const el = wrap.current;
    const cvs = canvas.current;
    const gl = cvs.getContext("webgl", { antialias: true });

    if (!gl) {
      setFailed(true);
      return undefined;
    }

    let program;
    try {
      program = createProgram(gl, VERTEX, FRAGMENT);
    } catch (error) {
      console.error("Unable to initialize SilkDrag WebGL:", error);
      setFailed(true);
      return undefined;
    }
    gl.useProgram(program);
    const pos = gl.getAttribLocation(program, "a_pos");
    const uv = gl.getAttribLocation(program, "a_uv");
    const shade = gl.getAttribLocation(program, "a_shade");
    gl.uniform1i(gl.getUniformLocation(program, "u_tex"), 0);

    const vbo = gl.createBuffer();
    const ibo = gl.createBuffer();
    const texture = createTexture(gl);
    const poster = document.createElement("canvas");
    const colors = readColors();
    let sim = null;

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.floor(w * ratio);
      cvs.height = Math.floor(h * ratio);
      gl.viewport(0, 0, cvs.width, cvs.height);

      poster.width = cvs.width;
      poster.height = cvs.height;
      paintPoster(poster, colors);
      uploadCanvas(gl, texture, poster);

      sim = createSim(w, h);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, sim.indices, gl.STATIC_DRAW);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    const startedAt = performance.now();
    let last = startedAt;
    let frame;
    let plan = null;
    let planCycle = -1;

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (!sim) return;

      const p = latest.current;
      const dt = Math.min(now - last, 33) / 1000;
      last = now;

      let grab = grabRef.current;

      // demo mode: a pretend finger drags the cloth every few seconds
      if (p.demo) {
        const cycle = Math.floor((now - startedAt) / 4200);
        const local = (now - startedAt) % 4200;

        if (cycle !== planCycle) {
          planCycle = cycle;
          plan = {
            x: sim.w * rand(0.3, 0.7),
            y: sim.h * rand(0.3, 0.7),
            mx: sim.w * rand(-0.3, 0.3),
            my: sim.h * rand(-0.3, 0.3),
          };
        }

        if (local < 1400) {
          const k = 1 - Math.pow(1 - local / 1400, 3);
          grab = { x: plan.x, y: plan.y, dx: plan.mx * k, dy: plan.my * k };
        } else {
          grab = null;
        }
      }

      for (let s = 0; s < SUBSTEPS; s += 1) step(sim, dt / SUBSTEPS, p, grab);
      fillVertices(sim, p.sheen);

      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, sim.data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(uv);
      gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 24, 8);
      gl.enableVertexAttribArray(shade);
      gl.vertexAttribPointer(shade, 2, gl.FLOAT, false, 24, 16);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.drawElements(gl.TRIANGLES, sim.indices.length, gl.UNSIGNED_SHORT, 0);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const point = (e) => {
    const rect = wrap.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top, rect };
  };

  if (failed) {
    return (
      <div className="grid h-full w-full place-items-center p-6 text-center text-paper/60">
        WebGL is not available on this device.
      </div>
    );
  }

  return (
    <div
      ref={wrap}
      onPointerDown={(e) => {
        if (demo) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        const { x, y } = point(e);
        grabRef.current = { x, y, dx: 0, dy: 0 };
      }}
      onPointerMove={(e) => {
        const grab = grabRef.current;
        if (!grab || demo) return;

        const { x, y, rect } = point(e);
        let dx = x - grab.x;
        let dy = y - grab.y;

        // keep the pull in a range where the mesh cannot fold over itself
        const max = Math.min(rect.width, rect.height) * 0.55;
        const length = Math.hypot(dx, dy);
        if (length > max) {
          dx *= max / length;
          dy *= max / length;
        }

        grab.dx = dx;
        grab.dy = dy;
      }}
      onPointerUp={() => {
        grabRef.current = null;
      }}
      onPointerCancel={() => {
        grabRef.current = null;
      }}
      className="relative h-full w-full cursor-grab touch-none overflow-hidden active:cursor-grabbing"
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label="A poster of silk that you can drag"
        className="absolute inset-0 h-full w-full"
      />
      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Drag the silk
        </p>
      )}
    </div>
  );
}
