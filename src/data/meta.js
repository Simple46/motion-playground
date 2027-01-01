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
  "/lab": {
    title: "Animation lab",
    description:
      "Unusual, interactive animation experiments you can tweak live and copy: split-flap boards, pull cords, flashlights, docks and more.",
  },
  "/lab/collection": {
    title: "My collection",
    description:
      "Your saved Lab experiments and named setups, with share links and backup.",
  },

  "/cards": {
    title: "Make a card",
    description:
      "Write a birthday, New Year, Eid, graduation or thank-you card and send it as a link.",
  },
  "/card": {
    title: "A card for you",
    description: "Someone made you a card. Open it to see their message.",
  },
  "/arcade": {
    title: "Arcade",
    description:
      "Five quick, animated brain games for memory, focus and logic. Free, with no account.",
  },

  "/studio": {
    title: "Site Studio",
    description:
      "Build a website for your business with drag and drop. Choose animations, add your WhatsApp and links, and download a ready-to-publish site.",
  },
};

export function resolveMeta(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path.startsWith("/lab/")) {
    return {
      title: "Lab experiment",
      description: "Tweak this animation experiment live and copy the code.",
    };
  }

  if (pages[path]) return pages[path];
  if (path.startsWith("/templates/")) {
    return {
      title: "Template preview",
      description:
        "Preview a landing page template on desktop and mobile, then export it.",
    };
  }

  if (path.startsWith("/arcade/")) {
    return {
      title: "Brain game",
      description: "A quick animated brain game. See how high you can score.",
    };
  }
  return { title: "Page not found", description: "This page could not be found." };
}
