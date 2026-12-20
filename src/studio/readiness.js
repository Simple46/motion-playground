import { intl } from "./generator/escape";
import { hrefFor } from "./generator/links";
import { imageBytes } from "./images";

const MAX_PHOTO_BYTES = 1_500_000;

function allImages(project) {
  const images = [project.business.logo];

  project.sections
    .filter((s) => s.visible)
    .forEach((s) => {
      if (s.image) images.push(s.image);
      if (Array.isArray(s.images)) images.push(...s.images);
    });

  return images.filter((i) => i && i.src);
}

// Each check says what is wrong and which step fixes it
export function checkReadiness(project) {
  const b = project.business;
  const visible = project.sections.filter((s) => s.visible);
  const images = allImages(project);

  const missingAlt = images.filter((i) => !String(i.alt || "").trim()).length;
  const totalBytes = images.reduce((sum, i) => sum + imageBytes(i.src), 0);
  const heroButtons = visible
    .filter((s) => s.type === "hero")
    .flatMap((s) => [s.primary, s.secondary])
    .filter((btn) => btn && String(btn.label || "").trim());
  const brokenButtons = heroButtons.filter((btn) => !hrefFor(btn.link, project)).length;

  const whatsappDigits = intl(b.whatsapp).length;
  const numberOk = !b.whatsapp.trim() || (whatsappDigits >= 10 && whatsappDigits <= 15);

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
      ok: numberOk,
      title: "Your WhatsApp number looks right",
      fix: "Use the full number, for example 0803 123 4567 or 234 803 123 4567.",
      step: "business",
    },
    {
      id: "hero",
      ok: visible.some((s) => s.type === "hero" && String(s.headline || "").trim()),
      title: "The page starts with a clear headline",
      fix: "Add a Hero section with a headline.",
      step: "sections",
    },
    {
      id: "contact-section",
      ok: visible.some((s) => s.type === "contact"),
      title: "There is a Contact section",
      fix: "Add a Contact section so visitors know how to reach you.",
      step: "sections",
    },
    {
      id: "buttons",
      ok: brokenButtons === 0,
      title: "Every button goes somewhere",
      fix: `${brokenButtons} button${brokenButtons === 1 ? " has" : "s have"} no working link. Check the Hero buttons.`,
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
