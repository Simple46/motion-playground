import { resolveLink } from "./generator/links";
import { sectionButtons } from "./model"

const LABELS = {
  whatsapp: "WhatsApp",
  phone: "A phone call",
  email: "An email",
  url: "Another website",
};

// Works out how visitors can reach each page, and where each page sends them
export function buildSiteMap(project) {
  const entries = project.pages.map((page, i) => ({
    page,
    home: i === 0,
    from: [],
    to: [],
  }));
  const byId = new Map(entries.map((e) => [e.page.id, e]));

  // the menu
  project.nav.forEach((item) => {
    const resolved = resolveLink(item.link, project, null);
    if (resolved?.pageId)
      byId.get(resolved.pageId)?.from.push(`The menu ("${item.label}")`);
  });

  // buttons inside sections
  project.pages.forEach((page) => {
    const entry = byId.get(page.id);

    page.sections
      .filter((s) => s.visible)
      .forEach((s) => {
                sectionButtons(s).forEach((btn) => {
            const resolved = resolveLink(btn.link, project, page);
            if (!resolved) return;

            if (resolved.pageId) {
              const target = byId.get(resolved.pageId);
              target.from.push(`${page.title}: the button "${btn.label}"`);
              entry.to.push({ button: btn.label, target: target.page.title });
            } else if (btn.link.type === "section") {
              entry.to.push({ button: btn.label, target: "A section on the same page" });
            } else {
              entry.to.push({ button: btn.label, target: LABELS[btn.link.type] ?? "" });
            }
          });
      });
  });

  return entries.map((e) => ({ ...e, unreachable: !e.home && e.from.length === 0 }));
}
