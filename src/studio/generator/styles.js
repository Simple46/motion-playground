import { contrast } from "../../theme/color";
import { FONTS, PALETTES, RADII } from "../model";
import { easing } from "./springEase";

export function resolveLook(project) {
  const look = project.look;
  const palette = PALETTES.find((p) => p.id === look.palette) ?? PALETTES[0];
  const font = FONTS.find((f) => f.id === look.font) ?? FONTS[0];
  const radius = RADII.find((r) => r.id === look.radius) ?? RADII[1];
  const accent = /^#[0-9a-f]{6}$/i.test(look.brand || "") ? look.brand : palette.accent;
  const accentInk =
    contrast("#ffffff", accent) >= contrast("#0a0a0a", accent) ? "#ffffff" : "#0a0a0a";

  return { palette, font, radius, accent, accentInk };
}

const BASE = `
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;background:var(--bg);color:var(--text);font-family:var(--font-body);line-height:1.6;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;height:auto}
a{color:inherit}
h1,h2,h3{margin:0;font-family:var(--font-heading);line-height:1.12;letter-spacing:-.01em}
p{margin:0 0 1rem}
.wrap{width:min(1100px,100% - 2.5rem);margin-inline:auto}
.section{padding:4.5rem 0}
.section h2{font-size:clamp(1.8rem,5vw,2.7rem);margin-bottom:.75rem}
.lead{max-width:40rem;color:var(--muted);font-size:1.1rem}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;padding:.85rem 1.5rem;border:2px solid var(--accent);border-radius:999px;background:var(--accent);color:var(--accent-ink);font-weight:600;text-decoration:none;cursor:pointer;transition:translate .25s ease,box-shadow .25s ease}
.btn.ghost{background:transparent;color:var(--text);border-color:color-mix(in srgb,var(--text) 28%,transparent)}
.btn.small{padding:.55rem 1.1rem;font-size:.95rem}
.card{background:var(--surface);border-radius:var(--radius);padding:1.5rem;transition:translate .25s ease,box-shadow .25s ease}
.card h3{font-size:1.25rem;margin-bottom:.5rem}
.card p{color:var(--muted);margin-bottom:.5rem}
.card p.price{color:var(--text);font-weight:700}

.site-header{position:sticky;top:0;z-index:30;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid color-mix(in srgb,var(--text) 10%,transparent)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:1rem;min-height:64px}
.brand{display:flex;align-items:center;gap:.6rem;font-family:var(--font-heading);font-size:1.15rem;font-weight:700;text-decoration:none}
.brand img{height:34px;width:auto}
.nav{display:none;align-items:center;gap:1.4rem}
.nav a:not(.btn){color:var(--muted);font-weight:500;text-decoration:none}
.nav a:not(.btn):hover{color:var(--text)}
.menu-btn{display:grid;gap:5px;padding:.6rem;border:0;background:none;cursor:pointer}
.menu-btn span{display:block;width:22px;height:2px;border-radius:2px;background:var(--text)}
.nav.open{display:flex;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:flex-start;gap:1rem;padding:1.25rem;background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--text) 10%,transparent)}
@media(min-width:820px){.nav{display:flex}.menu-btn{display:none}}

.hero{padding:4.5rem 0 3.5rem}
.hero-grid{display:grid;gap:2.5rem;align-items:center}
.hero h1{font-size:clamp(2.3rem,7vw,4.3rem);letter-spacing:-.02em;margin-bottom:1rem}
.hero-image img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--radius)}
.actions{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.75rem}
@media(min-width:820px){.hero-grid.has-image{grid-template-columns:1.1fr .9fr}}

.split{display:grid;gap:2rem;align-items:center}
.split-image img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--radius)}
.prose p{color:var(--muted);font-size:1.05rem}
.checks{list-style:none;margin:1.25rem 0 0;padding:0;display:grid;gap:.6rem}
.checks li{position:relative;padding-left:1.8rem;font-weight:500}
.checks li::before{content:"";position:absolute;left:0;top:.35rem;width:1.1rem;height:1.1rem;border-radius:50%;background:var(--accent)}
.checks li::after{content:"";position:absolute;left:.38rem;top:.5rem;width:.35rem;height:.6rem;border:solid var(--accent-ink);border-width:0 2px 2px 0;transform:rotate(45deg)}
@media(min-width:820px){.split.has-image{grid-template-columns:1fr 1fr}}

.cards{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:2rem}
.gallery{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));margin-top:2rem}
.gallery img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--radius)}
.quote blockquote{margin:0 0 1rem;font-size:1.1rem;color:var(--text)}
.quote figcaption{color:var(--muted);font-size:.95rem}

.contact-actions{display:flex;flex-wrap:wrap;gap:.75rem;margin:1.5rem 0}
.details{display:grid;gap:.25rem;color:var(--muted)}
.details strong{color:var(--text)}

.site-footer{padding:2.5rem 0 5rem;border-top:1px solid color-mix(in srgb,var(--text) 10%,transparent);color:var(--muted);font-size:.95rem}
.site-footer p{margin:0 0 .4rem}
.float-wa{position:fixed;right:1rem;bottom:1rem;z-index:40;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.25)}

.js [data-anim]{opacity:0;transition:opacity calc(var(--dur) * .6) ease,transform var(--dur) var(--ease),filter var(--dur) ease}
.js [data-anim="fade-up"]{transform:translateY(28px)}
.js [data-anim="slide"]{transform:translateX(-40px)}
.js [data-anim="zoom"]{transform:scale(.92)}
.js [data-anim="blur"]{filter:blur(12px)}
.js [data-anim="stagger"]{opacity:1;transition:none}
.js [data-anim="stagger"]>[data-item]{opacity:0;transform:translateY(24px);transition:opacity calc(var(--dur) * .6) ease,transform var(--dur) var(--ease),translate .25s ease;transition-delay:calc(var(--i,0) * var(--stagger)),calc(var(--i,0) * var(--stagger)),0s}
.js [data-anim].in{opacity:1;transform:none;filter:none}
.js [data-anim="stagger"].in>[data-item]{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .js [data-anim],.js [data-anim]>[data-item]{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}
}
  .nav a[aria-current="page"]{color:var(--text)!important}
.footer-nav{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;margin:0 0 1rem}
.footer-nav a{color:var(--muted);text-decoration:none}
.footer-nav a:hover{color:var(--text)}
.more{margin-top:1.75rem}


.numbers{display:grid;gap:1.5rem;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-top:2rem;text-align:center}
.figure{display:block;font-family:var(--font-heading);font-size:clamp(2.2rem,6vw,3.6rem);font-weight:700;line-height:1.1;color:var(--accent)}
.stat-label{color:var(--muted)}
.plans{align-items:stretch}
.plan{display:flex;flex-direction:column}
.plan.featured{outline:2px solid var(--accent)}
.card .plan-price{color:var(--text);font-family:var(--font-heading);font-size:1.8rem;font-weight:700;margin:.25rem 0 1rem}
.plan-price span{color:var(--muted);font-size:.95rem;font-weight:500}
.plan .actions{margin-top:auto;padding-top:1.25rem}
.faq{display:grid;gap:.75rem;margin-top:1.5rem;max-width:46rem}
.faq-item{background:var(--surface);border-radius:var(--radius);padding:1rem 1.25rem}
.faq-item summary{display:flex;justify-content:space-between;gap:1rem;cursor:pointer;font-weight:600;list-style:none}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item summary::after{content:"+";color:var(--accent);font-size:1.4rem;line-height:1}
.faq-item[open] summary::after{content:"\\2212"}
.faq-item div{margin-top:.75rem;color:var(--muted)}
`;

const HOVER_CSS = {
  none: "",
  lift: ".card:hover,.btn:hover{translate:0 -4px}",
  glow: ".card:hover,.btn:hover{box-shadow:0 0 0 1px var(--accent),0 12px 40px -12px var(--accent)}",
};

// when the preview is not playing animations, content simply appears
const STATIC_PREVIEW =
  "html.static [data-anim],html.static [data-anim]>[data-item]{transition:none!important}";

export function buildCss(project, { animated = true } = {}) {
  const { palette, font, radius, accent, accentInk } = resolveLook(project);
  const ease = easing(project.look.feel);

  return `:root{--bg:${palette.bg};--text:${palette.text};--muted:${palette.muted};--surface:${palette.surface};--accent:${accent};--accent-ink:${accentInk};--radius:${radius.value};--font-heading:${font.heading};--font-body:${font.body};--ease:cubic-bezier(.22,1,.36,1);--dur:${ease.duration}s;--stagger:${ease.stagger}s}
@supports (transition-timing-function:linear(0,1)){:root{--ease:${ease.linear}}}
${BASE}

${HOVER_CSS[project.look.hover] ?? ""}
${animated ? "" : STATIC_PREVIEW}`;
}
