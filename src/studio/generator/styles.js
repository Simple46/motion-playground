import { contrast } from "../../theme/color";
import { FONTS, PALETTES, RADII, SPACINGS, TEXT_SPACINGS } from "../model";
import { easing } from "./springEase";

const HEX = /^#[0-9a-f]{6}$/i;
const FONT_NAME = /^[A-Za-z0-9 ]{1,40}$/;
const SAFE_QUERY = /^[A-Za-z0-9+:;@.=&-]+$/;

const hex = (value, fallback) => (HEX.test(value || "") ? value : fallback);
const inkFor = (accent) =>
  contrast("#ffffff", accent) >= contrast("#0a0a0a", accent) ? "#ffffff" : "#0a0a0a";

function modeColors(project, mode) {
  const { look } = project;
  const palette = PALETTES.find((p) => p.id === look.palette) ?? PALETTES[0];
  const base = palette[mode];
  const custom = look.custom?.[mode] ?? {};
  const accent = hex(look.brand, base.accent);

  return {
    bg: hex(custom.bg, base.bg),
    text: hex(custom.text, base.text),
    surface: hex(custom.surface, ""),
    accent,
    ink: inkFor(accent),
  };
}

export function resolveFonts(project) {
  const { look } = project;
  const custom = look.customFont ?? {};
  const fallback = "system-ui, -apple-system, sans-serif";

  if (
    look.font === "custom" &&
    FONT_NAME.test(custom.heading || "") &&
    SAFE_QUERY.test(custom.headingQuery || "")
  ) {
    const hasBody =
      FONT_NAME.test(custom.body || "") && SAFE_QUERY.test(custom.bodyQuery || "");
    const queries = [custom.headingQuery, hasBody ? custom.bodyQuery : ""].filter(
      Boolean
    );

    return {
      heading: `"${custom.heading}", ${fallback}`,
      body: `"${hasBody ? custom.body : custom.heading}", ${fallback}`,
      google: [...new Set(queries)].map((q) => `family=${q}`).join("&"),
    };
  }

  const preset = FONTS.find((f) => f.id === look.font) ?? FONTS[0];
  return { heading: preset.heading, body: preset.body, google: preset.google };
}

export function resolveLook(project) {
  const light = modeColors(project, "light");
  return {
    light,
    dark: modeColors(project, "dark"),
    fonts: resolveFonts(project),
    accent: light.accent,
    accentInk: light.ink,
  };
}

/*
  Design rules used here (after Jonas Schmedtmann):
  - spacing comes from one scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
  - type sizes come from one scale, and headings are tighter than body text
  - line height: 1.05 for big headings, 1.2 for subheadings, 1.6 for paragraphs
  - paragraphs never run wider than 65 characters
  - small uppercase labels get extra letter spacing, big headings get less
*/
const BASE = `
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:5rem}
body{margin:0;background:var(--bg);color:var(--text);font-family:var(--font-body);font-size:1rem;line-height:var(--lh-body);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img{display:block;max-width:100%;height:auto}
svg{flex-shrink:0}
a{color:inherit}
h1,h2,h3{margin:0;font-family:var(--font-heading);font-weight:700;letter-spacing:-.02em;text-wrap:balance}
h1{font-size:clamp(2.75rem,7vw,4.625rem);line-height:var(--lh-heading)}
h2{font-size:clamp(1.875rem,4.5vw,2.75rem);line-height:var(--lh-heading)}
h3{font-size:1.375rem;line-height:var(--lh-sub);letter-spacing:-.01em}
p{margin:0 0 var(--space-4);max-width:65ch}
.wrap{width:min(1120px,100% - 2.5rem);margin-inline:auto}
.section{padding-block:var(--section)}
.head{margin-bottom:var(--space-7)}
.head h2{margin-bottom:var(--space-4)}
.head p{margin-bottom:0}
.lead{color:var(--muted);font-size:clamp(1.125rem,2.2vw,1.3125rem)}
.badge{display:inline-flex;align-items:center;gap:var(--space-2);margin-bottom:var(--space-5);padding:.375rem .875rem;border-radius:999px;background:color-mix(in srgb,var(--accent) 12%,transparent);font-size:.8125rem;font-weight:600;letter-spacing:.04em}
.badge::before{content:"";width:.5rem;height:.5rem;border-radius:50%;background:var(--accent)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2);padding:.875rem 1.5rem;border:1px solid transparent;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-weight:600;line-height:1.2;text-decoration:none;cursor:pointer;transition:translate .25s ease,box-shadow .25s ease}
.btn svg{width:1.125rem;height:1.125rem}
.btn.ghost{background:transparent;color:var(--text);border-color:var(--line)}
.btn.small{padding:.5rem 1.125rem;font-size:.9375rem}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:var(--space-6);transition:translate .25s ease,box-shadow .25s ease}
.card h3{margin-bottom:var(--space-2)}
.card p{color:var(--muted);margin-bottom:var(--space-2)}
.card p.price{color:var(--text);font-weight:700}
.icon{display:grid;place-items:center;width:3rem;height:3rem;margin-bottom:var(--space-5);border-radius:calc(var(--radius) - 2px);background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent)}
.icon svg{width:1.5rem;height:1.5rem}

.site-header{position:sticky;top:0;z-index:30;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:var(--space-4);min-height:4.25rem}
.brand{display:flex;align-items:center;gap:var(--space-3);font-family:var(--font-heading);font-size:1.1875rem;font-weight:700;letter-spacing:-.01em;text-decoration:none}
.brand img{height:2.125rem;width:auto}
.nav{display:none;align-items:center;gap:var(--space-5)}
.nav a:not(.btn){color:var(--muted);font-size:.9375rem;font-weight:500;text-decoration:none;transition:color .2s}
.nav a:not(.btn):hover,.nav a[aria-current="page"]{color:var(--text)}
.bar-end{display:flex;align-items:center;gap:var(--space-1)}
.theme-btn,.menu-btn{display:grid;place-items:center;width:2.5rem;height:2.5rem;border:0;border-radius:50%;background:none;color:var(--text);cursor:pointer}
.theme-btn:hover,.menu-btn:hover{background:var(--line)}
.theme-btn svg{width:1.25rem;height:1.25rem}
.i-sun{display:none}
[data-theme="dark"] .i-sun{display:block}
[data-theme="dark"] .i-moon{display:none}
.menu-btn{align-content:center;gap:5px}
.menu-btn span{display:block;width:1.25rem;height:2px;border-radius:2px;background:currentColor}
.nav.open{display:flex;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:flex-start;gap:var(--space-4);padding:var(--space-5) 1.25rem var(--space-6);background:var(--bg);border-bottom:1px solid var(--line)}
@media(min-width:820px){.nav{display:flex}.menu-btn{display:none}}

.hero{position:relative;isolation:isolate;padding-top:clamp(3.5rem,9vw,7rem);padding-bottom:var(--section)}
.hero-grid{display:grid;gap:var(--space-7);align-items:center}
.hero h1{margin-bottom:var(--space-5)}
.hero-image img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--radius);border:1px solid var(--line)}
.actions{display:flex;flex-wrap:wrap;gap:var(--space-3);margin-top:var(--space-6)}
.more{margin-top:var(--space-6)}
@media(min-width:900px){.hero-grid.has-image{grid-template-columns:1.1fr .9fr;gap:var(--space-8)}}

.split{display:grid;gap:var(--space-7);align-items:center}
.split-image img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--radius);border:1px solid var(--line)}
.prose p{color:var(--muted);font-size:1.0625rem}
.checks{list-style:none;margin:var(--space-5) 0 0;padding:0;display:grid;gap:var(--space-3)}
.checks li{position:relative;padding-left:2rem;font-weight:500}
.checks li::before{content:"";position:absolute;left:0;top:.2rem;width:1.25rem;height:1.25rem;border-radius:50%;background:var(--accent)}
.checks li::after{content:"";position:absolute;left:.45rem;top:.42rem;width:.35rem;height:.6rem;border:solid var(--accent-ink);border-width:0 2px 2px 0;transform:rotate(45deg)}
@media(min-width:900px){.split.has-image{grid-template-columns:1fr 1fr;gap:var(--space-8)}}

.cards{display:grid;gap:var(--space-5);grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))}
.cards.projects{grid-template-columns:repeat(auto-fit,minmax(18rem,1fr))}
.gallery{display:grid;gap:var(--space-3);grid-template-columns:repeat(auto-fill,minmax(10.5rem,1fr))}
.gallery img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--radius)}
.quote blockquote{margin:0 0 var(--space-4);font-size:1.125rem;line-height:var(--lh-sub)}
.quote figcaption{color:var(--muted);font-size:.9375rem}
.project{display:flex;flex-direction:column;padding:0;overflow:hidden}
.project img{width:100%;aspect-ratio:16/10;object-fit:cover;border-bottom:1px solid var(--line)}
.project-body{display:flex;flex:1;flex-direction:column;padding:var(--space-6)}
.tags{display:flex;flex-wrap:wrap;gap:var(--space-2);margin:var(--space-2) 0 var(--space-4);padding:0;list-style:none}
.tags li{padding:.25rem .75rem;border:1px solid var(--line);border-radius:999px;color:var(--muted);font-size:.8125rem}
.project .actions{margin-top:auto;padding-top:var(--space-4)}

.contact-actions{display:flex;flex-wrap:wrap;gap:var(--space-3);margin:var(--space-6) 0}
.details{display:grid;gap:var(--space-3);color:var(--muted)}
.details p{margin:0}
.details strong{color:var(--text)}

.site-footer{padding:var(--space-8) 0 var(--space-9);border-top:1px solid var(--line);color:var(--muted);font-size:.9375rem}
.site-footer p{margin:0 0 var(--space-2)}
.footer-nav{display:flex;flex-wrap:wrap;gap:var(--space-2) var(--space-5);margin-bottom:var(--space-5)}
.footer-nav a{text-decoration:none}
.footer-nav a:hover{color:var(--text)}
.float-wa{position:fixed;right:1rem;bottom:1rem;z-index:40;display:grid;place-items:center;width:3.5rem;height:3.5rem;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.25)}

.numbers{display:grid;gap:var(--space-6);grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr));text-align:center}
.figure{display:block;font-family:var(--font-heading);font-size:clamp(2.5rem,6vw,3.875rem);font-weight:700;line-height:var(--lh-heading);letter-spacing:-.02em;color:var(--accent)}
.stat-label{color:var(--muted)}
.plans{align-items:stretch}
.plan{display:flex;flex-direction:column}
.plan.featured{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.card .plan-price{margin:var(--space-1) 0 var(--space-5);color:var(--text);font-family:var(--font-heading);font-size:1.875rem;font-weight:700;letter-spacing:-.02em}
.plan-price span{color:var(--muted);font-family:var(--font-body);font-size:.9375rem;font-weight:500}
.plan .actions{margin-top:auto;padding-top:var(--space-5)}
.faq{display:grid;gap:var(--space-3);max-width:46rem}
.faq-item{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:var(--space-4) var(--space-5)}
.faq-item summary{display:flex;justify-content:space-between;gap:var(--space-4);cursor:pointer;font-weight:600;list-style:none}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item summary::after{content:"+";color:var(--accent);font-size:1.5rem;line-height:1}
.faq-item[open] summary::after{content:"\\2212"}
.faq-item div{margin-top:var(--space-3);color:var(--muted)}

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
`;

const HOVER_CSS = {
  none: "",
  lift: ".card:hover,.btn:hover{translate:0 -4px}",
  glow: ".card:hover,.btn:hover{box-shadow:0 0 0 1px var(--accent),0 12px 40px -12px var(--accent)}",
};

// a soft light in the brand colour behind the top of the page
const HERO_GLOW =
  ".hero::before{content:'';position:absolute;inset:-30% -10% auto;height:90%;z-index:-1;background:radial-gradient(50% 60% at 75% 25%,color-mix(in srgb,var(--accent) 24%,transparent),transparent 70%);pointer-events:none}";

// when the preview is not playing animations, content simply appears
const STATIC_PREVIEW =
  "html.static [data-anim],html.static [data-anim]>[data-item]{transition:none!important}";

const vars = (c) =>
  `--bg:${c.bg};--text:${c.text};--accent:${c.accent};--accent-ink:${c.ink};--surface:${c.surface || "color-mix(in srgb,var(--text) 5%,var(--bg))"}`;

export function buildCss(project, { animated = true } = {}) {
  const { light, dark, fonts } = resolveLook(project);
  const look = project.look;

  const radius = RADII.find((r) => r.id === look.radius) ?? RADII[1];
  const section = SPACINGS.find((s) => s.id === look.spacing) ?? SPACINGS[1];
  const lineHeight =
    TEXT_SPACINGS.find((t) => t.id === look.textSpacing) ?? TEXT_SPACINGS[1];
  const ease = easing(look.feel);

  const accent2 = hex(look.accent2, "");
  const stops = accent2
    ? `var(--accent),${accent2}`
    : "color-mix(in srgb,var(--accent),white 16%),color-mix(in srgb,var(--accent),black 20%)";

  return `:root{color-scheme:light;${vars(light)};--muted:color-mix(in srgb,var(--text) 64%,var(--bg));--line:color-mix(in srgb,var(--text) 12%,transparent);--font-heading:${fonts.heading};--font-body:${fonts.body};--radius:${radius.value};--section:${section.value};--lh-body:${lineHeight.value};--lh-heading:1.05;--lh-sub:1.2;--space-1:.25rem;--space-2:.5rem;--space-3:.75rem;--space-4:1rem;--space-5:1.5rem;--space-6:2rem;--space-7:3rem;--space-8:4rem;--space-9:6rem;--ease:cubic-bezier(.22,1,.36,1);--dur:${ease.duration}s;--stagger:${ease.stagger}s}
[data-theme="dark"]{color-scheme:dark;${vars(dark)}}
@supports (transition-timing-function:linear(0,1)){:root{--ease:${ease.linear}}}
${BASE}
${look.gradientButtons ? `.btn:not(.ghost){background:linear-gradient(135deg,${stops});border-color:transparent}` : ""}
${look.heroGlow ? HERO_GLOW : ""}
${HOVER_CSS[look.hover] ?? ""}
${animated ? "" : STATIC_PREVIEW}`;
}
