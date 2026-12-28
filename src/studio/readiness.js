import { intl } from "./generator/escape";
import { resolveLink } from "./generator/links";
import { imageBytes } from "./images";
import { resolveImage } from "./imageStore"
import { sectionButtons } from "./model"

const MAX_PHOTO_BYTES = 1_500_000;

// Each check says what is wrong and which step fixes it
export function checkReadiness(project) {
  const b = project.business;

  const entries = project.pages.flatMap((page) =>
    page.sections.filter((s) => s.visible).map((section) => ({ page, section }))
  );

  const images = [
    b.logo,
    ...entries.flatMap(({ section: s }) => [
      s.image,
      ...(Array.isArray(s.images) ? s.images : []),
    ]),
  ].filter((i) => i && i.src);

  const missingAlt = images.filter((i) => !String(i.alt || "").trim()).length;
   const totalBytes = images.reduce((sum, i) => sum + imageBytes(resolveImage(i.src)), 0);

   const buttons = entries.flatMap(({ page, section }) =>
    sectionButtons(section).map((btn) => ({ btn, page }))
  );
  const brokenButtons = buttons.filter(
    ({ btn, page }) => !resolveLink(btn.link, project, page)
  ).length;

  const brokenMenu = project.nav.filter(
    (item) => !String(item.label || "").trim() || !resolveLink(item.link, project, null)
  ).length;

  const emptyPages = project.pages.filter((p) => !p.sections.some((s) => s.visible));
  const home = project.pages[0];
  const whatsappDigits = intl(b.whatsapp).length;

  return [
    {
      id: "name",
      ok: Boolean(b.name.trim()),
      title: "Your business name is added",
      fix: "Type your business name in the Business step.",
      step: "business",
    },
    {
      id: "contact",
      ok: Boolean(b.whatsapp.trim() || b.phone.trim() || b.email.trim()),
      title: "Visitors have a way to contact you",
      fix: "Add a WhatsApp number, phone number or email in the Business step.",
      step: "business",
    },
    {
      id: "number",
      ok: !b.whatsapp.trim() || (whatsappDigits >= 10 && whatsappDigits <= 15),
      title: "Your WhatsApp number looks right",
      fix: "Use the full number, for example 0803 123 4567 or 234 803 123 4567.",
      step: "business",
    },
    {
      id: "pages",
      ok: emptyPages.length === 0,
      title: "Every page has something on it",
      fix: `${emptyPages.map((p) => `"${p.title}"`).join(", ")} ${emptyPages.length === 1 ? "has" : "have"} no visible sections. Add one, or delete the page.`,
      step: "sections",
    },
    {
      id: "hero",
      ok: home.sections.some(
        (s) => s.visible && s.type === "hero" && String(s.headline || "").trim()
      ),
      title: "The home page starts with a clear headline",
      fix: "Add a Hero section with a headline to your first page.",
      step: "sections",
    },
    {
      id: "contact-section",
      ok: entries.some(({ section }) => section.type === "contact"),
      title: "There is a Contact section somewhere",
      fix: "Add a Contact section, or a Contact page, so visitors know how to reach you.",
      step: "pages",
    },
    {
      id: "menu",
      ok: project.pages.length < 2 || project.nav.length > 0,
      title: "Your menu is not empty",
      fix: "You have more than one page, but no menu. Add menu links so visitors can move around.",
      step: "pages",
    },
    {
      id: "menu-links",
      ok: brokenMenu === 0,
      title: "Every menu link works",
      fix: `${brokenMenu} menu link${brokenMenu === 1 ? " has" : "s have"} no label or no working destination.`,
      step: "pages",
    },
    {
      id: "buttons",
      ok: brokenButtons === 0,
      title: "Every button goes somewhere",
      fix: `${brokenButtons} button${brokenButtons === 1 ? " has" : "s have"} no working link. Check the buttons in your sections.`,
      step: "sections",
    },
    {
      id: "alt",
      ok: missingAlt === 0,
      title: "Every photo has a description",
      fix: `${missingAlt} photo${missingAlt === 1 ? " needs" : "s need"} a short description. It helps people using screen readers, and Google.`,
      step: "sections",
    },
    {
      id: "weight",
      ok: totalBytes <= MAX_PHOTO_BYTES,
      title: `Photos stay light (${(totalBytes / 1048576).toFixed(1)} MB)`,
      fix: "Use fewer or smaller photos. Light pages load quickly on mobile data.",
      step: "sections",
    },
  ];
}
