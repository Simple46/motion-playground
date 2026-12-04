export const SITE_NAME = "Motion Playground";

const pages = {
  "/": {
    title: "Interactive web animation studio",
    description:
      "Explore modern web animation, build a theme with fonts, palettes and motion presets, and copy production-ready React components.",
  },
  "/theme": {
    title: "Theme studio",
    description:
      "Pick palettes, font pairs and motion presets, check contrast, and export Tailwind, Motion and font code.",
  },
  "/components": {
    title: "Components",
    description:
      "Themed, animated React components with live demos, explanations and the real source code.",
  },
  "/templates": {
    title: "Templates",
    description:
      "Landing page templates for SaaS, portfolios and events. Preview on desktop and mobile, then export.",
  },
  "/playground": {
    title: "Spring playground",
    description:
      "Tune stiffness, damping and mass, see the real spring curve, and copy the values for Motion.",
  },
  "/offline": {
    title: "Offline game",
    description: "A tiny runner game that appears when your connection drops.",
  },
};

export function resolveMeta(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (pages[path]) return pages[path];
  if (path.startsWith("/templates/")) {
    return {
      title: "Template preview",
      description:
        "Preview a landing page template on desktop and mobile, then export it.",
    };
  }
  return { title: "Page not found", description: "This page could not be found." };
}
