import { esc, intl } from "./escape";
import { anchorAttrs, resolveLink } from "./links";
import { renderers } from "./blocks";
import { buildCss, resolveLook } from "./styles";
import { MOTION_JS } from "./motionScript";
import { iconSvg } from "../icons";
import { resolveImage } from "../imageStore";
import { pageLink, pageSlugs } from "../model";
import { SITE_URL } from "../../config/site";

const CREDIT_URL = `${SITE_URL}/studio`;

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

function readme(name, pageCount) {
  return `${name || "Your website"}
==========================

This folder is a complete website of ${pageCount} page${pageCount === 1 ? "" : "s"}. There is nothing to install.

To put it online for free (about 2 minutes):
1. Unzip this file.
2. Go to https://app.netlify.com/drop
3. Drag the unzipped folder onto the page.

To check it first, double-click index.html and it opens in your browser.

Files
- index.html and the other .html files  your pages (index.html is the home page)
- 404.html    shown when someone types an address that does not exist
- style.css   colours, fonts, spacing and layout
- motion.js   the small script for animations, the light and dark switch and the mobile menu
- images/     your photos

To change something later, open Studio again, edit, download a new zip and upload it again.
`;
}

// mode "export": a file per page, images saved as files
// mode "preview": one self-contained page, used inside the builder
export function buildSite(project, options = {}) {
  const {
    mode = "export",
    animated = true,
    scrollY = 0,
    pageId = "",
    anchor = "",
    forceTheme = "",
  } = options;
  const b = project.business;
  const look = project.look;
  const { fonts, accent, accentInk } = resolveLook(project);
  const css = buildCss(project, { animated: mode === "export" ? true : animated });
  const slugs = pageSlugs(project.pages);
  const siteMode = ["light", "dark", "auto"].includes(look.mode) ? look.mode : "light";

  /* images */
  const assets = new Map();
  const known = new Map();

  const resolveSrc = (raw) => {
    const src = resolveImage(raw); // photos are stored by reference, so look the real picture up
    if (!src || mode === "preview" || !src.startsWith("data:")) return src;
    if (known.has(src)) return known.get(src);

    const type = (src.match(/^data:image\/(\w+)/)?.[1] ?? "webp").replace("jpeg", "jpg");
    const path = `images/photo-${known.size + 1}.${type}`;
    known.set(src, path);
    assets.set(path, src);
    return path;
  };

  const img = (image, { eager = false } = {}) => {
    const source = image?.src ? resolveSrc(image.src) : "";
    return source
      ? `<img src="${esc(source)}" alt="${esc(image.alt || "")}" loading="${eager ? "eager" : "lazy"}" decoding="async">`
      : "";
  };

  /* shared head pieces */
  const letter = (b.name.trim()[0] || "S").toUpperCase();
  const favicon = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='${accent}'/><text x='32' y='45' font-size='36' font-family='Arial' font-weight='700' text-anchor='middle' fill='${accentInk}'>${esc(letter)}</text></svg>`
  )}`;

  const fontLinks = fonts.google
    ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?${esc(fonts.google)}&display=swap" rel="stylesheet">`
    : "";

  // runs before the page is drawn, so there is no flash of the wrong colours
  const fromDevice =
    siteMode === "auto"
      ? '(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"'
      : `"${siteMode}"`;
  const themeScript = `(function(){var d=document.documentElement,t=null;d.classList.add("js");${
    look.modeToggle ? 'try{t=localStorage.getItem("theme")}catch(e){}' : ""
  }if(t!=="light"&&t!=="dark"){t=${fromDevice}}d.setAttribute("data-theme",t)})()`;

  /* everything that makes up one page, apart from the document wrapper */
  const pageParts = (page, index, override = {}) => {
    const ctx = { project, page, mode, img };
    const sections = page.sections.filter((s) => s.visible);
    const main =
      override.main ??
      sections
        .map((s) => (renderers[s.type] ? renderers[s.type](s, ctx) : ""))
        .join("\n");

    const link = (target) => resolveLink(target, project, page);
    const home = link(pageLink(project.pages[0].id));
    const whatsapp = link({
      type: "whatsapp",
      value: "",
      message: "Hello, I found you on your website.",
    });

    const menu = project.nav
      .map((navItem) => {
        const resolved = link(navItem.link);
        if (!resolved || !String(navItem.label || "").trim()) return "";
        const current =
          resolved.pageId === page.id && !resolved.section ? ' aria-current="page"' : "";
        return `<a${anchorAttrs(resolved, mode)}${current}>${esc(navItem.label)}</a>`;
      })
      .join("");

    const cta =
      b.headerCta !== false && whatsapp
        ? `<a class="btn small"${anchorAttrs(whatsapp, mode)}>WhatsApp</a>`
        : "";

    const themeButton = look.modeToggle
      ? `<button class="theme-btn" type="button" aria-label="Switch between light and dark mode">${iconSvg("Sun", { className: "i-sun" })}${iconSvg("Moon", { className: "i-moon" })}</button>`
      : "";

    const header = `<header class="site-header"><div class="wrap bar"><a class="brand"${anchorAttrs(home, mode)}>${img(b.logo, { eager: true })}<span>${esc(b.name || "Your business")}</span></a><nav class="nav" aria-label="Main">${menu}${cta}</nav><div class="bar-end">${themeButton}<button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button></div></div></header>`;

    const floating =
      b.floatingWhatsapp && whatsapp
        ? `<a class="float-wa"${anchorAttrs(whatsapp, mode)} aria-label="Chat on WhatsApp">${iconSvg("MessageCircle", { size: 28 })}</a>`
        : "";

    const footerPages = project.pages
      .map((p) => `<a${anchorAttrs(link(pageLink(p.id)), mode)}>${esc(p.title)}</a>`)
      .join("");

    const footer = `<footer class="site-footer"><div class="wrap">${project.pages.length > 1 ? `<nav class="footer-nav" aria-label="Pages">${footerPages}</nav>` : ""}<p><strong>${esc(b.name)}</strong>${b.tagline ? ` · ${esc(b.tagline)}` : ""}</p><p>© ${new Date().getFullYear()} ${esc(b.name)}. All rights reserved.</p>${b.credit !== false ? `<p>Made with <a href="${CREDIT_URL}" target="_blank" rel="noopener">Motion Playground Studio</a></p>` : ""}</div></footer>`;

    const title =
      override.title ??
      (index === 0
        ? b.tagline
          ? `${b.name} | ${b.tagline}`
          : b.name || "My website"
        : `${page.title} | ${b.name}`);

    const aboutText = sections.find((s) => s.type === "about")?.text || "";
    const description =
      override.description ??
      (page.description || b.tagline || String(aboutText).slice(0, 150));

    const head = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="${accent}">
<link rel="icon" href="${favicon}">
${fontLinks}
${index === 0 && !override.main ? jsonLd(b) : ""}
<script>${themeScript}</script>`;

    return { head, header, main, footer, floating };
  };

  /* preview: one page inside the builder */
  if (mode === "preview") {
    const page = project.pages.find((p) => p.id === pageId) ?? project.pages[0];
    const parts = pageParts(page, project.pages.indexOf(page));

    const previewScript = `(function(){
  var y = ${Number(scrollY) || 0};
  var anchor = ${JSON.stringify(anchor).replace(/</g, "\\u003c")};
  ${forceTheme ? `document.documentElement.setAttribute("data-theme", ${JSON.stringify(forceTheme)});` : ""}
  ${animated ? "" : 'document.querySelectorAll("[data-anim]").forEach(function(e){e.classList.add("in")});'}
  window.addEventListener("load", function(){
    var target = anchor ? document.getElementById(anchor) : null;
    if (target) target.scrollIntoView(); else window.scrollTo(0, y);
  });
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[data-page]");
    if (!a) return;
    e.preventDefault();
    parent.postMessage({ source: "studio-preview", type: "navigate", pageId: a.getAttribute("data-page"), section: a.getAttribute("data-section") || "" }, "*");
  });
  var waiting = false;
  window.addEventListener("scroll", function(){
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function(){ parent.postMessage({ source: "studio-preview", type: "scroll", y: window.scrollY }, "*"); waiting = false; });
  });
})();`;

    const html = `<!doctype html><html lang="en"${animated ? "" : ' class="static"'}><head>${parts.head}<style>${css}</style></head><body id="top">${parts.header}<main>${parts.main}</main>${parts.footer}${parts.floating}<script>${MOTION_JS}</script><script>${previewScript}</script></body></html>`;
    return { html, files: {}, assets };
  }

  /* export: a file for every page */
  const wrapDocument = (parts) => `<!doctype html>
<html lang="en">
<head>
${parts.head}
<link rel="stylesheet" href="style.css">
</head>
<body id="top">
${parts.header}
<main>
${parts.main}
</main>
${parts.footer}
${parts.floating}
<script src="motion.js" defer></script>
</body>
</html>
`;

  const files = {
    "style.css": css,
    "motion.js": MOTION_JS,
    "robots.txt": "User-agent: *\nAllow: /\n",
    "README.txt": readme(b.name, project.pages.length),
  };

  project.pages.forEach((page, index) => {
    files[`${slugs.get(page.id)}.html`] = wrapDocument(pageParts(page, index));
  });

  const homeLink = anchorAttrs({ href: "index.html" }, "export");
  files["404.html"] = wrapDocument(
    pageParts(project.pages[0], 0, {
      title: `Page not found | ${b.name}`,
      description: "This page could not be found.",
      main: `<section class="section"><div class="wrap"><h1>Page not found</h1><p class="lead">The page you are looking for does not exist, or has moved.</p><div class="actions"><a class="btn"${homeLink}>Back to the home page</a></div></div></section>`,
    })
  );

  return { html: files["index.html"], files, assets };
}
