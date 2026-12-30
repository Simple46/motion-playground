import { motionPresets } from "../theme/presets";

export const STUDIO_VERSION = 3;

const tag = () => Math.random().toString(36).slice(2, 7);

export const emptyImage = () => ({ src: "", alt: "" });
export const noLink = () => ({ type: "none", value: "", message: "", section: "" });
export const pageLink = (pageId, section = "") => ({
  type: "page",
  value: pageId,
  message: "",
  section,
});
export const emptyButton = () => ({ label: "", link: noLink() });

export const slugify = (text = "") =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* ---------- Sections ---------- */
export const SECTION_TYPES = {
  hero: {
    label: "Hero",
    text: "The first thing visitors see: your headline, one sentence and your main button.",
  },
  features: {
    label: "Why choose us",
    text: "Three to six short points, each with an icon.",
  },
  about: {
    label: "About",
    text: "Tell your story and give people a reason to trust you.",
  },
  services: {
    label: "Services or products",
    text: "Cards that show what you sell, with an icon, a short description and a price.",
  },
  projects: {
    label: "Projects",
    text: "Cards with a picture, a short description, tags and a link. Great for portfolios.",
  },
  gallery: {
    label: "Gallery",
    text: "A grid of photos of your work, products or place.",
  },
  pricing: {
    label: "Pricing",
    text: "Two or three plans or packages, so visitors can compare and choose.",
  },
  numbers: {
    label: "Numbers",
    text: "Big figures that count up, like customers served or years open.",
  },
  testimonials: {
    label: "Testimonials",
    text: "Short quotes from happy customers. People trust other customers.",
  },
  faq: {
    label: "Questions and answers",
    text: "Answer what customers always ask, before they have to ask.",
  },
  contact: {
    label: "Contact",
    text: "Buttons for WhatsApp, calling, email and directions.",
  },
};

const DEFAULTS = {
  hero: () => ({
    eyebrow: "",
    headline: "Welcome to our business",
    subheadline:
      "Tell visitors in one sentence what you do and why they should choose you.",
    primary: {
      label: "Chat on WhatsApp",
      link: {
        type: "whatsapp",
        value: "",
        message: "Hello, I would like to know more.",
        section: "",
      },
    },
    secondary: emptyButton(),
    image: emptyImage(),
  }),
  features: () => ({
    title: "Why choose us",
    intro: "",
    items: [
      {
        icon: "ShieldCheck",
        title: "Reliable",
        text: "Say in a sentence why customers can count on you.",
      },
      {
        icon: "Zap",
        title: "Fast",
        text: "Say in a sentence how quickly you get things done.",
      },
      {
        icon: "Heart",
        title: "Friendly",
        text: "Say in a sentence what it feels like to work with you.",
      },
    ],
  }),
  about: () => ({
    title: "About us",
    text: "Write a short story about your business: who you are, what you do and what makes you different.",
    points: ["", "", ""],
    image: emptyImage(),
    button: emptyButton(),
  }),
  services: () => ({
    title: "What we offer",
    intro: "",
    items: [
      {
        icon: "Star",
        title: "First service",
        text: "Describe it in a sentence or two.",
        price: "",
      },
      {
        icon: "Star",
        title: "Second service",
        text: "Describe it in a sentence or two.",
        price: "",
      },
      {
        icon: "Star",
        title: "Third service",
        text: "Describe it in a sentence or two.",
        price: "",
      },
    ],
    button: emptyButton(),
  }),
  projects: () => ({
    title: "Selected work",
    intro: "",
    items: [
      {
        title: "Project one",
        text: "A short note about the problem you solved and what you made.",
        tags: "Design, Development",
        image: emptyImage(),
        button: emptyButton(),
      },
      {
        title: "Project two",
        text: "A short note about the problem you solved and what you made.",
        tags: "Design",
        image: emptyImage(),
        button: emptyButton(),
      },
    ],
  }),
  gallery: () => ({ title: "Gallery", images: [] }),
  pricing: () => ({
    title: "Our prices",
    intro: "",
    items: [
      {
        name: "Basic",
        price: "₦10,000",
        note: "per order",
        features: "One thing included\nAnother thing included",
        featured: false,
        button: emptyButton(),
      },
      {
        name: "Standard",
        price: "₦25,000",
        note: "per order",
        features: "Everything in Basic\nSomething extra",
        featured: true,
        button: emptyButton(),
      },
    ],
  }),
  numbers: () => ({
    title: "",
    items: [
      { value: "500+", label: "Happy customers" },
      { value: "5", label: "Years in business" },
      { value: "24h", label: "Average delivery" },
    ],
  }),
  testimonials: () => ({
    title: "What customers say",
    items: [
      {
        quote: "Add a real comment from one of your customers here.",
        name: "Customer name",
        role: "",
      },
    ],
  }),
  faq: () => ({
    title: "Common questions",
    items: [
      {
        question: "How do I order?",
        answer: "Write the answer here in a sentence or two.",
      },
      {
        question: "Do you deliver?",
        answer: "Write the answer here in a sentence or two.",
      },
    ],
  }),
  contact: () => ({
    title: "Get in touch",
    text: "We reply quickly. Tap a button to reach us.",
    showWhatsapp: true,
    showCall: true,
    showEmail: true,
    showDirections: true,
  }),
};

// ids double as page anchors, so they stay readable: "services", "services-2"
export function makeSection(type, existingIds = [], overrides = {}) {
  let id = type;
  let n = 2;
  while (existingIds.includes(id)) {
    id = `${type}-${n}`;
    n += 1;
  }

  return {
    id,
    type,
    visible: true,
    animation: "fade-up",
    ...DEFAULTS[type](),
    ...overrides,
  };
}

export const sectionTitle = (s) =>
  s.title || s.headline || SECTION_TYPES[s.type]?.label || "Section";

/* ---------- Pages and menu ---------- */
export const PAGE_KINDS = [
  {
    id: "about",
    title: "About",
    text: "Your story, and why customers can trust you.",
    sections: ["about", "testimonials"],
  },
  {
    id: "services",
    title: "Services",
    text: "A list of what you sell, with prices.",
    sections: ["services"],
  },
  {
    id: "work",
    title: "Work",
    text: "Projects with pictures and links.",
    sections: ["projects"],
  },
  {
    id: "pricing",
    title: "Pricing",
    text: "Plans, and answers to common questions.",
    sections: ["pricing", "faq"],
  },
  {
    id: "gallery",
    title: "Gallery",
    text: "Photos of your work or products.",
    sections: ["gallery"],
  },
  {
    id: "contact",
    title: "Contact",
    text: "WhatsApp, call, email and directions.",
    sections: ["contact"],
  },
  {
    id: "empty",
    title: "New page",
    text: "Start empty and add your own sections.",
    sections: [],
  },
];

export function makePage(kind, existingIds = []) {
  const base = slugify(kind.title) || "page";
  let id = base;
  let n = 2;
  while (existingIds.includes(id)) {
    id = `${base}-${n}`;
    n += 1;
  }

  const ids = [];
  const sections = kind.sections.map((type) => {
    const section = makeSection(type, ids);
    ids.push(section.id);
    return section;
  });

  return { id, title: kind.title, description: "", sections };
}

export const makeNavItem = (label, link) => ({ id: `nav-${tag()}`, label, link });

// The first page is always the homepage (index.html). The others are named after their titles.
export function pageSlugs(pages) {
  const used = new Set(["index", "404"]);
  const slugs = new Map();

  pages.forEach((page, i) => {
    if (i === 0) {
      slugs.set(page.id, "index");
      return;
    }

    const base = slugify(page.title) || "page";
    let slug = base;
    let n = 2;
    while (used.has(slug)) {
      slug = `${base}-${n}`;
      n += 1;
    }
    used.add(slug);
    slugs.set(page.id, slug);
  });

  return slugs;
}

/* ---------- Business and look ---------- */
export const defaultBusiness = () => ({
  name: "",
  tagline: "",
  logo: emptyImage(),
  whatsapp: "",
  phone: "",
  email: "",
  address: "",
  hours: "",
  mapLink: "",
  instagram: "",
  floatingWhatsapp: true,
  headerCta: true,
  credit: true,
});

export const defaultLook = () => ({
  palette: "fresh",
  mode: "light", // light | dark | auto
  modeToggle: false,
  brand: "",
  accent2: "",
  custom: {
    light: { bg: "", text: "", surface: "" },
    dark: { bg: "", text: "", surface: "" },
  },
  font: "system",
  customFont: { heading: "", headingQuery: "", body: "", bodyQuery: "" },
  feel: "smooth",
  hover: "lift",
  radius: "soft",
  spacing: "comfortable",
  textSpacing: "normal",
  heroGlow: true,
  gradientButtons: false,
});

// every palette has a light and a dark version
export const PALETTES = [
  {
    id: "fresh",
    name: "Emerald",
    light: { bg: "#ffffff", text: "#0f172a", accent: "#059669" },
    dark: { bg: "#0b1210", text: "#ecfdf5", accent: "#34d399" },
  },
  {
    id: "ocean",
    name: "Ocean",
    light: { bg: "#ffffff", text: "#0b1b33", accent: "#2563eb" },
    dark: { bg: "#0a1020", text: "#e6edff", accent: "#60a5fa" },
  },
  {
    id: "warm",
    name: "Sunset",
    light: { bg: "#fffaf5", text: "#2b1d14", accent: "#ea580c" },
    dark: { bg: "#140d09", text: "#fff1e6", accent: "#fb923c" },
  },
  {
    id: "rose",
    name: "Rose",
    light: { bg: "#fffafb", text: "#4c0519", accent: "#e11d48" },
    dark: { bg: "#14090c", text: "#ffe4e8", accent: "#fb7185" },
  },
  {
    id: "violet",
    name: "Violet",
    light: { bg: "#fcfbff", text: "#1e1537", accent: "#7c3aed" },
    dark: { bg: "#0e0a1a", text: "#efe9ff", accent: "#a78bfa" },
  },
  {
    id: "gold",
    name: "Gold",
    light: { bg: "#fffdf7", text: "#2a2110", accent: "#b45309" },
    dark: { bg: "#0f0d0a", text: "#f7f1e3", accent: "#fbbf24" },
  },
  {
    id: "lime",
    name: "Lime",
    light: { bg: "#ffffff", text: "#0f172a", accent: "#4d7c0f" },
    dark: { bg: "#0b0b0c", text: "#f5f5f4", accent: "#b6ff3b" },
  },
  {
    id: "mono",
    name: "Mono",
    light: { bg: "#fafaf9", text: "#1c1917", accent: "#1c1917" },
    dark: { bg: "#0c0a09", text: "#fafaf9", accent: "#fafaf9" },
  },
];

const SYSTEM_STACK = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

export const FONTS = [
  {
    id: "system",
    name: "System font",
    note: "Fastest. Nothing to download.",
    heading: SYSTEM_STACK,
    body: SYSTEM_STACK,
    google: "",
  },
  {
    id: "inter",
    name: "Inter",
    note: "Clear and neutral. Works for anything.",
    heading: '"Inter", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
    google: "family=Inter:wght@400;500;600;700",
  },
  {
    id: "poppins",
    name: "Poppins and Inter",
    note: "Modern and friendly.",
    heading: '"Poppins", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
    google: "family=Poppins:wght@600;700&family=Inter:wght@400;500;600",
  },
  {
    id: "outfit",
    name: "Outfit and Inter",
    note: "Rounded and fresh. Good for food, beauty and kids.",
    heading: '"Outfit", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
    google: "family=Outfit:wght@500;600;700&family=Inter:wght@400;500;600",
  },
  {
    id: "grotesk",
    name: "Space Grotesk and Inter",
    note: "Sharp and modern. Good for portfolios and tech.",
    heading: '"Space Grotesk", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
    google: "family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600",
  },
  {
    id: "playfair",
    name: "Playfair and Inter",
    note: "Elegant. Good for fashion, events and beauty.",
    heading: '"Playfair Display", Georgia, serif',
    body: '"Inter", system-ui, sans-serif',
    google: "family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600",
  },
  {
    id: "dmsans",
    name: "DM Sans",
    note: "Clean and calm.",
    heading: '"DM Sans", system-ui, sans-serif',
    body: '"DM Sans", system-ui, sans-serif',
    google: "family=DM+Sans:wght@400;500;700",
  },
];

export const MODES = [
  { id: "light", name: "Light", text: "A light background." },
  { id: "dark", name: "Dark", text: "A dark background." },
  {
    id: "auto",
    name: "Match the visitor",
    text: "Follows whether the visitor's phone or computer is set to light or dark.",
  },
];

export const RADII = [
  { id: "square", name: "Sharp", value: "4px" },
  { id: "soft", name: "Soft", value: "12px" },
  { id: "round", name: "Round", value: "24px" },
];

// Spacing and line height follow a fixed scale, so the page always feels balanced
export const SPACINGS = [
  {
    id: "compact",
    name: "Compact",
    value: "clamp(3rem, 7vw, 4rem)",
    text: "Sections sit close together. Good for short pages.",
  },
  {
    id: "comfortable",
    name: "Comfortable",
    value: "clamp(4rem, 9vw, 6rem)",
    text: "The default. Generous space between sections.",
  },
  {
    id: "roomy",
    name: "Roomy",
    value: "clamp(5rem, 12vw, 8rem)",
    text: "A lot of breathing room. Good for portfolios and luxury brands.",
  },
];

export const TEXT_SPACINGS = [
  { id: "snug", name: "Snug", value: "1.45", text: "Lines sit closer together." },
  {
    id: "normal",
    name: "Normal",
    value: "1.6",
    text: "The default, and the easiest to read.",
  },
  { id: "airy", name: "Airy", value: "1.8", text: "More space between lines." },
];

export const HOVERS = [
  {
    id: "none",
    name: "None",
    text: "Nothing happens when someone points at a card or button.",
  },
  {
    id: "lift",
    name: "Lift",
    text: "Cards and buttons rise slightly. Clear and friendly.",
  },
  {
    id: "glow",
    name: "Glow",
    text: "A soft glow in your brand colour appears around cards and buttons.",
  },
];

export const FEELS = motionPresets.map(({ id, name, note }) => ({ id, name, note }));

/* ---------- Animations ---------- */
export const ANIMATIONS = [
  {
    id: "none",
    name: "None",
    text: "Nothing moves. Best for text-heavy pages and the fastest feel.",
  },
  {
    id: "fade-up",
    name: "Fade up",
    text: "Content rises gently while it fades in. Works almost everywhere.",
  },
  {
    id: "slide",
    name: "Slide in",
    text: "Content slides in from the left. Good for story sections.",
  },
  {
    id: "zoom",
    name: "Zoom in",
    text: "Content grows slightly as it appears. Good for photos and offers.",
  },
  {
    id: "blur",
    name: "Soft blur",
    text: "Content sharpens as it appears. A calm, premium feel.",
  },
  {
    id: "stagger",
    name: "One by one",
    text: "Cards and items appear one after another. Best for lists of services and photos.",
  },
];
export const ANIMATION_IDS = ANIMATIONS.map((a) => a.id);

/* ---------- Links ---------- */
export const LINK_TYPES = [
  {
    id: "none",
    label: "No link",
    text: "The button stays hidden until you choose where it goes.",
  },
  {
    id: "page",
    label: "A page on this website",
    text: "Takes the visitor to another page of your site. You can even pick a spot on that page.",
  },
  {
    id: "section",
    label: "A section on this page",
    text: "Scrolls the visitor to another part of the same page.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp chat",
    text: "Opens WhatsApp with your message ready to send. Most customers find this easiest.",
  },
  {
    id: "phone",
    label: "Phone call",
    text: "Starts a call when someone taps it on a phone.",
  },
  {
    id: "email",
    label: "Email",
    text: "Opens the visitor's email app with your address filled in.",
  },
  {
    id: "url",
    label: "Another website",
    text: "Opens any web address, such as your Instagram page or a Paystack payment link.",
  },
];

/* ---------- Saved projects ---------- */
// Version 1 had one page. Its sections become the Home page, and its menu choices become menu links.
function fromV1(project) {
  const sections = project.sections.map((s) => {
    const clean = { ...s };
    delete clean.menu;
    delete clean.menuLabel;
    return clean;
  });

  const nav = project.sections
    .filter((s) => s.menu && String(s.menuLabel || "").trim())
    .map((s) => makeNavItem(s.menuLabel, pageLink("home", s.id)));

  return {
    version: 2,
    business: { ...defaultBusiness(), ...project.business },
    look: { ...defaultLook(), ...project.look },
    pages: [{ id: "home", title: "Home", description: "", sections }],
    nav,
  };
}

// Version 3 added light and dark mode. The two old dark palettes become dark mode.
const OLD_DARK = { night: "lime", gold: "gold" };

function fromV2(project) {
  const old = project.look?.palette;

  return {
    ...project,
    version: STUDIO_VERSION,
    look: {
      ...defaultLook(),
      ...project.look,
      palette: OLD_DARK[old] ?? old,
      mode: old in OLD_DARK ? "dark" : "light",
    },
  };
}

export function migrate(project) {
  let next = project;
  if (next.version === 1) next = fromV1(next);
  if (next.version === 2) next = fromV2(next);
  return next;
}

export const isProject = (p) =>
  Boolean(
    p &&
    p.business &&
    p.look &&
    ((p.version === 1 && Array.isArray(p.sections)) ||
      ((p.version === 2 || p.version === STUDIO_VERSION) &&
        Array.isArray(p.pages) &&
        p.pages.length > 0 &&
        Array.isArray(p.nav)))
  );

/* ---------- Helpers ---------- */
export const moveItem = (items, index, delta) => {
  const target = index + delta;
  if (target < 0 || target >= items.length) return items;

  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
};

// Every button a section can contain, so the checks and the site map see them all
export const sectionButtons = (s) =>
  [
    s.primary,
    s.secondary,
    s.button,
    ...(Array.isArray(s.items) ? s.items.map((i) => i.button) : []),
  ].filter((btn) => btn && String(btn.label || "").trim());
