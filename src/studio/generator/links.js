import { pageSlugs } from "../model";
import { esc, intl, safeUrl } from "./escape";

// Turns a link choice into a real address. Returns null when it cannot work.
// `page` is the page the link sits on, which "a section on this page" needs.
export function resolveLink(link, project, page) {
  if (!link) return null;
  const b = project.business;

  switch (link.type) {
    case "page": {
      const target = project.pages.find((p) => p.id === link.value);
      if (!target) return null;

      const slug = pageSlugs(project.pages).get(target.id);
      const section = target.sections.some((s) => s.id === link.section && s.visible)
        ? link.section
        : "";
      return {
        href: `${slug}.html${section ? `#${section}` : ""}`,
        pageId: target.id,
        section,
      };
    }

    case "section":
      return page?.sections.some((s) => s.id === link.value && s.visible)
        ? { href: `#${link.value}` }
        : null;

    case "whatsapp": {
      const number = intl(link.value || b.whatsapp);
      if (!number) return null;
      const text = link.message ? `?text=${encodeURIComponent(link.message)}` : "";
      return { href: `https://wa.me/${number}${text}` };
    }

    case "phone": {
      const number = intl(link.value || b.phone || b.whatsapp);
      return number ? { href: `tel:+${number}` } : null;
    }

    case "email": {
      const address = String(link.value || b.email || "").trim();
      return address ? { href: `mailto:${address}` } : null;
    }

    case "url": {
      const href = safeUrl(link.value);
      return href ? { href } : null;
    }

    default:
      return null;
  }
}

// In the builder's preview, links between pages are intercepted, so they carry data attributes
export function anchorAttrs(resolved, mode) {
  let attrs = ` href="${esc(resolved.href)}"`;

  if (/^https?:\/\//i.test(resolved.href)) attrs += ' target="_blank" rel="noopener"';
  if (mode === "preview" && resolved.pageId) {
    attrs += ` data-page="${esc(resolved.pageId)}"`;
    if (resolved.section) attrs += ` data-section="${esc(resolved.section)}"`;
  }

  return attrs;
}

export function instagram(raw) {
  const handle = String(raw || "")
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .split(/[/?#]/)[0]
    .replace(/[^A-Za-z0-9._]/g, "");

  return handle ? { handle, url: `https://instagram.com/${handle}` } : null;
}
