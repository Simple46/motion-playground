import { esc, intl } from "./escape";
import { hrefFor } from "./links";
import { renderers } from "./blocks";
import { buildCss, resolveLook } from "./styles";
import { MOTION_JS } from "./motionScript";

const CREDIT_URL = "https://motion-playground.vercel.app/studio";

function jsonLd(b) {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: b.name,
  };
  if (b.tagline) data.description = b.tagline;

  const phone = intl(b.phone || b.whatsapp);
  if (phone) data.telephone = `+${phone}`;
  if (b.email) data.email = b.email;
  if (b.address) data.address = { "@type": "PostalAddress", streetAddress: b.address };

  // "<" is escaped so the data can never close the script tag
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function readme(name) {
  return `${name || "Your website"}
==========================

This folder is a complete website. There is nothing to install.

To put it online for free (about 2 minutes):
1. Unzip this file.
2. Go to https://app.netlify.com/drop
3. Drag the unzipped folder onto the page.

To check it first, double-click index.html and it opens in your browser.

Files
- index.html  your page
- style.css   colours, fonts and layout
- motion.js   the small script that runs the animations and the mobile menu
- images/     your photos

To change something later, open Studio again, edit, download a new zip and upload it again.
`;
}

// mode "export": separate files, images saved as files
// mode "preview": one self-contained document, used inside the builder
export function buildSite(
  project,
  { mode = "export", animated = true, scrollY = 0 } = {}
) {
  const b = project.business;
  const { font, accent, accentInk } = resolveLook(project);
  const css = buildCss(project, { animated: mode === "export" ? true : animated });

  /* images */
  const assets = new Map();
  const known = new Map();

  const resolveSrc = (src) => {
    if (mode === "preview" || !src.startsWith("data:")) return src;
    if (known.has(src)) return known.get(src);

    const type = (src.match(/^data:image\/(\w+)/)?.[1] ?? "webp").replace("jpeg", "jpg");
    const path = `images/photo-${known.size + 1}.${type}`;
    known.set(src, path);
    assets.set(path, src);
    return path;
  };

  const img = (image, { eager = false } = {}) =>
    image?.src
      ? `<img src="${esc(resolveSrc(image.src))}" alt="${esc(image.alt || "")}" loading="${eager ? "eager" : "lazy"}" decoding="async">`
      : "";

  const ctx = { project, img };

  /* pieces */
  const visible = project.sections.filter((s) => s.visible);
  const body = visible
    .map((s) => (renderers[s.type] ? renderers[s.type](s, ctx) : ""))
    .join("\n");

  const whatsapp = hrefFor(
    { type: "whatsapp", message: "Hello, I found you on your website." },
    project
  );
  const menu = visible
    .filter((s) => s.menu && String(s.menuLabel || "").trim())
    .map((s) => `<a href="#${esc(s.id)}">${esc(s.menuLabel)}</a>`)
    .join("");
  const cta = whatsapp
    ? `<a class="btn small" href="${esc(whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>`
    : "";

  const header = `<header class="site-header"><div class="wrap bar"><a class="brand" href="#top">${img(b.logo, { eager: true })}<span>${esc(b.name || "Your business")}</span></a><button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button><nav class="nav" aria-label="Main">${menu}${cta}</nav></div></header>`;

  const floating =
    b.floatingWhatsapp && whatsapp
      ? `<a class="float-wa" href="${esc(whatsapp)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 20.5l1.6-5.5A8.4 8.4 0 1 1 21 11.5z"/></svg></a>`
      : "";

  const footer = `<footer class="site-footer"><div class="wrap"><p><strong>${esc(b.name)}</strong>${b.tagline ? ` · ${esc(b.tagline)}` : ""}</p><p>© ${new Date().getFullYear()} ${esc(b.name)}. All rights reserved.</p>${b.credit !== false ? `<p>Made with <a href="${CREDIT_URL}" target="_blank" rel="noopener">Motion Playground Studio</a></p>` : ""}</div></footer>`;

  /* document head */
  const about = visible.find((s) => s.type === "about")?.text || "";
  const description = b.tagline || String(about).slice(0, 150);
  const title = b.tagline ? `${b.name} | ${b.tagline}` : b.name || "My website";

  const letter = (b.name.trim()[0] || "S").toUpperCase();
  const favicon = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='${accent}'/><text x='32' y='45' font-size='36' font-family='Arial' font-weight='700' text-anchor='middle' fill='${accentInk}'>${esc(letter)}</text></svg>`
  )}`;

  const fonts = font.google
    ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?${font.google}&display=swap" rel="stylesheet">`
    : "";

  const head = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="${accent}">
<link rel="icon" href="${favicon}">
${fonts}
${jsonLd(b)}
<script>document.documentElement.classList.add("js")</script>`;

  const previewScript = `(function(){
  var y = ${Number(scrollY) || 0};
  ${animated ? "" : `document.querySelectorAll("[data-anim]").forEach(function(e){e.classList.add("in")});`}
  window.addEventListener("load", function(){ window.scrollTo(0, y); });
  var waiting = false;
  window.addEventListener("scroll", function(){
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function(){ parent.postMessage({ source: "studio-preview", y: window.scrollY }, "*"); waiting = false; });
  });
})();`;

  const htmlClass = mode === "preview" && !animated ? ' class="static"' : "";

  if (mode === "preview") {
    const html = `<!doctype html><html lang="en"${htmlClass}><head>${head}<style>${css}</style></head><body id="top">${header}<main>${body}</main>${footer}${floating}<script>${MOTION_JS}</script><script>${previewScript}</script></body></html>`;
    return { html, files: {}, assets };
  }

  const html = `<!doctype html>
<html lang="en">
<head>
${head}
<link rel="stylesheet" href="style.css">
</head>
<body id="top">
${header}
<main>
${body}
</main>
${footer}
${floating}
<script src="motion.js" defer></script>
</body>
</html>
`;

  return {
    html,
    assets,
    files: {
      "index.html": html,
      "style.css": css,
      "motion.js": MOTION_JS,
      "robots.txt": "User-agent: *\nAllow: /\n",
      "README.txt": readme(b.name),
    },
  };
}
