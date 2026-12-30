import { ANIMATION_IDS } from "../model";
import { iconSvg } from "../icons";
import { esc, list, safeUrl } from "./escape";
import { anchorAttrs, instagram, resolveLink } from "./links";

const animAttr = (name) =>
  ANIMATION_IDS.includes(name) && name !== "none" ? ` data-anim="${name}"` : "";

// headings fade up, even when the cards below use "one by one"
const headAttr = (s) => animAttr(s.animation === "stagger" ? "fade-up" : s.animation);

// items inside an animated block, used by the "one by one" animation
const item = (i) => ` data-item style="--i:${i}"`;

const iconBox = (name) => (name ? `<span class="icon">${iconSvg(name)}</span>` : "");

const paragraphs = (text = "") =>
  String(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`)
    .join("");

// "500+" becomes a number to count up to, with "+" kept on the end
function numberParts(raw) {
  const match = String(raw).match(/^(\D*?)(\d[\d,]*\.?\d*)(.*)$/);
  return match
    ? { prefix: match[1], value: match[2].replace(/,/g, ""), suffix: match[3] }
    : null;
}

export function button(btn, className, ctx) {
  if (!btn || !String(btn.label || "").trim()) return "";

  const resolved = resolveLink(btn.link, ctx.project, ctx.page);
  return resolved
    ? `<a class="${className}"${anchorAttrs(resolved, ctx.mode)}>${esc(btn.label)}</a>`
    : "";
}

// an optional extra button at the end of a section
const more = (btn, ctx) => {
  const html = button(btn, "btn", ctx);
  return html ? `<div class="actions more">${html}</div>` : "";
};

const wrapSection = (s, inner) =>
  `<section id="${esc(s.id)}" class="section section-${esc(s.type)}"><div class="wrap">${inner}</div></section>`;

const heading = (s, title, intro) =>
  title || intro
    ? `<div class="head"${headAttr(s)}>${title ? `<h2>${esc(title)}</h2>` : ""}${intro ? `<p class="lead">${esc(intro)}</p>` : ""}</div>`
    : "";

export const renderers = {
  hero(s, ctx) {
    const image = ctx.img(s.image, { eager: true });
    const primary = button(s.primary, "btn", ctx);
    const secondary = button(s.secondary, "btn ghost", ctx);
    const actions =
      primary || secondary ? `<div class="actions">${primary}${secondary}</div>` : "";
    const badge = String(s.eyebrow || "").trim()
      ? `<span class="badge">${esc(s.eyebrow)}</span>`
      : "";

    return `<section id="${esc(s.id)}" class="section hero"><div class="wrap"><div class="hero-grid${image ? " has-image" : ""}"${animAttr(s.animation)}><div${item(0)}>${badge}<h1>${esc(s.headline)}</h1><p class="lead">${esc(s.subheadline)}</p>${actions}</div>${image ? `<div class="hero-image"${item(1)}>${image}</div>` : ""}</div></div></section>`;
  },

  features(s) {
    const cards = list(s.items)
      .filter((it) => String(it.title || "").trim() || String(it.text || "").trim())
      .map(
        (it, i) =>
          `<article class="card"${item(i)}>${iconBox(it.icon)}<h3>${esc(it.title)}</h3>${it.text ? `<p>${esc(it.text)}</p>` : ""}</article>`
      )
      .join("");

    return wrapSection(
      s,
      `${heading(s, s.title, s.intro)}<div class="cards"${animAttr(s.animation)}>${cards}</div>`
    );
  },

  about(s, ctx) {
    const image = ctx.img(s.image);
    const points = list(s.points).filter((p) => String(p).trim());

    return wrapSection(
      s,
      `<div class="split${image ? " has-image" : ""}"${animAttr(s.animation)}><div${item(0)}><h2>${esc(s.title)}</h2><div class="prose">${paragraphs(s.text)}</div>${points.length ? `<ul class="checks">${points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}${more(s.button, ctx)}</div>${image ? `<div class="split-image"${item(1)}>${image}</div>` : ""}</div>`
    );
  },

  services(s, ctx) {
    const cards = list(s.items)
      .filter((it) => String(it.title || "").trim() || String(it.text || "").trim())
      .map(
        (it, i) =>
          `<article class="card"${item(i)}>${iconBox(it.icon)}<h3>${esc(it.title)}</h3>${it.text ? `<p>${esc(it.text)}</p>` : ""}${it.price ? `<p class="price">${esc(it.price)}</p>` : ""}</article>`
      )
      .join("");

    return wrapSection(
      s,
      `${heading(s, s.title, s.intro)}<div class="cards"${animAttr(s.animation)}>${cards}</div>${more(s.button, ctx)}`
    );
  },

  projects(s, ctx) {
    const cards = list(s.items)
      .filter((it) => String(it.title || "").trim())
      .map((it, i) => {
        const picture = ctx.img(it.image);
        const tags = String(it.tags || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
        const action = button(it.button, "btn ghost small", ctx);

        return `<article class="card project"${item(i)}>${picture}<div class="project-body"><h3>${esc(it.title)}</h3>${tags.length ? `<ul class="tags">${tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${it.text ? `<p>${esc(it.text)}</p>` : ""}${action ? `<div class="actions">${action}</div>` : ""}</div></article>`;
      })
      .join("");

    return wrapSection(
      s,
      `${heading(s, s.title, s.intro)}<div class="cards projects"${animAttr(s.animation)}>${cards}</div>`
    );
  },

  gallery(s, ctx) {
    const photos = list(s.images)
      .map((image, i) => {
        const tag = ctx.img(image);
        return tag ? `<div${item(i)}>${tag}</div>` : "";
      })
      .join("");

    return photos
      ? wrapSection(
          s,
          `${heading(s, s.title)}<div class="gallery"${animAttr(s.animation)}>${photos}</div>`
        )
      : "";
  },

  pricing(s, ctx) {
    const plans = list(s.items)
      .filter((p) => String(p.name || "").trim())
      .map((p, i) => {
        const features = String(p.features || "")
          .split("\n")
          .map((f) => f.trim())
          .filter(Boolean);
        const action = button(p.button, p.featured ? "btn" : "btn ghost", ctx);

        return `<article class="card plan${p.featured ? " featured" : ""}"${item(i)}><h3>${esc(p.name)}</h3><p class="plan-price">${esc(p.price)}${p.note ? ` <span>${esc(p.note)}</span>` : ""}</p>${features.length ? `<ul class="checks">${features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}${action ? `<div class="actions">${action}</div>` : ""}</article>`;
      })
      .join("");

    return wrapSection(
      s,
      `${heading(s, s.title, s.intro)}<div class="cards plans"${animAttr(s.animation)}>${plans}</div>`
    );
  },

  numbers(s) {
    const stats = list(s.items)
      .filter((it) => String(it.value || "").trim())
      .map((it, i) => {
        const parts = numberParts(it.value);
        const figure = parts
          ? `<span class="figure" data-count="${esc(parts.value)}" data-prefix="${esc(parts.prefix)}" data-suffix="${esc(parts.suffix)}">${esc(it.value)}</span>`
          : `<span class="figure">${esc(it.value)}</span>`;

        return `<div class="stat"${item(i)}>${figure}<span class="stat-label">${esc(it.label)}</span></div>`;
      })
      .join("");

    return stats
      ? wrapSection(
          s,
          `${heading(s, s.title)}<div class="numbers"${animAttr(s.animation)}>${stats}</div>`
        )
      : "";
  },

  testimonials(s) {
    const quotes = list(s.items)
      .filter((it) => String(it.quote || "").trim())
      .map(
        (it, i) =>
          `<figure class="card quote"${item(i)}><blockquote>“${esc(it.quote)}”</blockquote><figcaption><strong>${esc(it.name)}</strong>${it.role ? ` · ${esc(it.role)}` : ""}</figcaption></figure>`
      )
      .join("");

    return wrapSection(
      s,
      `${heading(s, s.title)}<div class="cards"${animAttr(s.animation)}>${quotes}</div>`
    );
  },

  faq(s) {
    const rows = list(s.items)
      .filter((q) => String(q.question || "").trim())
      .map(
        (q, i) =>
          `<details class="faq-item"${item(i)}><summary>${esc(q.question)}</summary><div>${paragraphs(q.answer)}</div></details>`
      )
      .join("");

    return wrapSection(
      s,
      `${heading(s, s.title)}<div class="faq"${animAttr(s.animation)}>${rows}</div>`
    );
  },

  contact(s, ctx) {
    const { project, page, mode } = ctx;
    const b = project.business;
    const pick = (type, message = "") =>
      resolveLink({ type, value: "", message }, project, page);

    const whatsapp = pick("whatsapp", "Hello, I found you on your website.");
    const call = pick("phone");
    const email = pick("email");
    const mapHref = safeUrl(b.mapLink);
    const map = mapHref ? { href: mapHref } : null;
    const insta = instagram(b.instagram);

    const actions = [
      s.showWhatsapp &&
        whatsapp &&
        `<a class="btn"${anchorAttrs(whatsapp, mode)}>${iconSvg("MessageCircle", { size: 18 })}Chat on WhatsApp</a>`,
      s.showCall &&
        call &&
        `<a class="btn ghost"${anchorAttrs(call, mode)}>${iconSvg("Phone", { size: 18 })}Call us</a>`,
      s.showEmail &&
        email &&
        `<a class="btn ghost"${anchorAttrs(email, mode)}>${iconSvg("Mail", { size: 18 })}Send an email</a>`,
      s.showDirections &&
        map &&
        `<a class="btn ghost"${anchorAttrs(map, mode)}>${iconSvg("MapPin", { size: 18 })}Get directions</a>`,
    ]
      .filter(Boolean)
      .join("");

    const details = [
      b.address && `<p><strong>Address</strong><br>${esc(b.address)}</p>`,
      b.hours &&
        `<p><strong>Opening hours</strong><br>${esc(b.hours).replace(/\n/g, "<br>")}</p>`,
      insta &&
        `<p><strong>Instagram</strong><br><a href="${esc(insta.url)}" target="_blank" rel="noopener">@${esc(insta.handle)}</a></p>`,
    ]
      .filter(Boolean)
      .join("");

    return wrapSection(
      s,
      `<div${headAttr(s)}><h2>${esc(s.title)}</h2>${s.text ? `<p class="lead">${esc(s.text)}</p>` : ""}${actions ? `<div class="contact-actions">${actions}</div>` : ""}${details ? `<div class="details">${details}</div>` : ""}</div>`
    );
  },
};
