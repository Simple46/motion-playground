import { intl, safeUrl } from "./escape";

// Turns a link choice into a real address. Returns null when it cannot work.
export function hrefFor(link, project) {
  if (!link) return null;
  const b = project.business;

  switch (link.type) {
    case "section":
      return project.sections.some((s) => s.id === link.value && s.visible)
        ? `#${link.value}`
        : null;

    case "whatsapp": {
      const number = intl(link.value || b.whatsapp);
      if (!number) return null;
      const text = link.message ? `?text=${encodeURIComponent(link.message)}` : "";
      return `https://wa.me/${number}${text}`;
    }

    case "phone": {
      const number = intl(link.value || b.phone || b.whatsapp);
      return number ? `tel:+${number}` : null;
    }

    case "email": {
      const address = String(link.value || b.email || "").trim();
      return address ? `mailto:${address}` : null;
    }

    case "url":
      return safeUrl(link.value);

    default:
      return null;
  }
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
