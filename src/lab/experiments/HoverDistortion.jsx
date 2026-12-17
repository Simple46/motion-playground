import { useEffect, useRef, useState } from "react";
import { createProgram, createTexture, readColors, uploadCanvas } from "../gl";

const VERTEX = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D u_tex;
uniform vec2 u_mouse;
uniform vec2 u_vel;
uniform float u_radius;
uniform float u_strength;
uniform float u_ripple;
uniform float u_split;
uniform float u_time;
uniform float u_aspect;
varying vec2 v_uv;

void main() {
  vec2 d = v_uv - u_mouse;
  d.x *= u_aspect;
  float dist = length(d);
  float falloff = exp(-(dist * dist) / (u_radius * u_radius));

  // the picture is dragged along with the pointer, plus a ripple spreading from it
  vec2 push = u_vel * falloff * u_strength * 6.0;
  vec2 dir = d / (dist + 0.0001);
  vec2 ripple = dir * sin(dist * 40.0 - u_time * 6.0) * 0.012 * falloff * u_ripple;
  vec2 offset = push + ripple;

  // each colour channel is sampled at a slightly different place
  float r = texture2D(u_tex, v_uv - offset * (1.0 + u_split)).r;
  float g = texture2D(u_tex, v_uv - offset).g;
  float b = texture2D(u_tex, v_uv - offset * (1.0 - u_split)).b;
  gl_FragColor = vec4(r, g, b, 1.0);
}`;

// The artwork that gets distorted. Stripes make the warping obvious.
function paintArt(canvas, colors) {
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;

  ctx.globalAlpha = 1;
  ctx.fillStyle = colors.ink;
  ctx.fillRect(0, 0, w, h);

  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, colors.accent);
  gradient.addColorStop(1, colors.ink);
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  ctx.globalAlpha = 0.16;
  ctx.fillStyle = colors.paper;
  const stripe = Math.max(6, Math.round(h / 26));
  for (let y = 0; y < h; y += stripe * 2) ctx.fillRect(0, y, w, stripe);

  ctx.globalAlpha = 1;
  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.arc(w * 0.7, h * 0.35, Math.min(w, h) * 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = colors.paper;
  ctx.lineWidth = Math.max(3, h * 0.012);
  ctx.beginPath();
  ctx.arc(w * 0.3, h * 0.62, Math.min(w, h) * 0.16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = colors.paper;
  ctx.font = `800 ${h * 0.24}px ${colors.family}`;
  ctx.fillText("WARP", w * 0.06, h * 0.9);
}

export default function HoverDistortion({
  radius = 0.2,
  strength = 1.2,
  ripple = 1,
  split = 0.5,
  demo = false,
}) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const target = useRef({ x: 0.5, y: 0.5 });
  const latest = useRef({ radius, strength, ripple, split, demo });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    latest.current = { radius, strength, ripple, split, demo };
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
      console.error("Unable to initialize HoverDistortion WebGL:", error);
      setFailed(true);
      return undefined;
    }
    gl.useProgram(program);

    // a rectangle that covers the whole canvas
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const position = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const u = {
      tex: uniform("u_tex"),
      mouse: uniform("u_mouse"),
      vel: uniform("u_vel"),
      radius: uniform("u_radius"),
      strength: uniform("u_strength"),
      ripple: uniform("u_ripple"),
      split: uniform("u_split"),
      time: uniform("u_time"),
      aspect: uniform("u_aspect"),
    };

    const texture = createTexture(gl);
    const art = document.createElement("canvas");
    const colors = readColors();

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.floor(w * ratio);
      cvs.height = Math.floor(h * ratio);
      gl.viewport(0, 0, cvs.width, cvs.height);

      art.width = cvs.width;
      art.height = cvs.height;
      paintArt(art, colors);
      uploadCanvas(gl, texture, art);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    const mouse = { x: 0.5, y: 0.5 };
    const velocity = { x: 0, y: 0 };
    let frame;

    const loop = (now) => {
      const p = latest.current;

      if (p.demo) {
        target.current.x = 0.5 + 0.32 * Math.sin(now * 0.0013);
        target.current.y = 0.5 + 0.25 * Math.sin(now * 0.0021 + 1);
      }

      // smooth position, and a smoothed speed that fades when the pointer stops
      const px = mouse.x;
      const py = mouse.y;
      mouse.x += (target.current.x - mouse.x) * 0.15;
      mouse.y += (target.current.y - mouse.y) * 0.15;
      velocity.x = velocity.x * 0.9 + (mouse.x - px) * 0.6;
      velocity.y = velocity.y * 0.9 + (mouse.y - py) * 0.6;

      gl.uniform1i(u.tex, 0);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform2f(u.vel, velocity.x, velocity.y);
      gl.uniform1f(u.radius, p.radius);
      gl.uniform1f(u.strength, p.strength);
      gl.uniform1f(u.ripple, p.ripple);
      gl.uniform1f(u.split, p.split);
      gl.uniform1f(u.time, now / 1000);
      gl.uniform1f(u.aspect, cvs.width / cvs.height);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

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
      onPointerMove={(e) => {
        if (demo) return;
        const rect = wrap.current.getBoundingClientRect();
        target.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        };
      }}
      className="relative h-full w-full touch-none overflow-hidden"
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label="Artwork that smears and splits colour under the cursor"
        className="absolute inset-0 h-full w-full"
      />
      {!demo && (
        <p className="label pointer-events-none absolute inset-x-0 bottom-4 text-center">
          Move over the picture
        </p>
      )}
    </div>
  );
}
