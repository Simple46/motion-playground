import { motionPresets } from "../theme/presets";

export const STUDIO_VERSION = 2;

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
  about: {
    label: "About",
    text: "Tell your story and give people a reason to trust you.",
  },
  services: {
    label: "Services or products",
    text: "Cards that show what you sell, with a short description and a price.",
  },
  gallery: {
    label: "Gallery",
    text: "A grid of photos of your work, products or place.",
  },
  testimonials: {
    label: "Testimonials",
    text: "Short quotes from happy customers. People trust other customers.",
  },
  contact: {
    label: "Contact",
    text: "Buttons for WhatsApp, calling, email and directions.",
  },

    pricing: { label: "Pricing", text: "Two or three plans or packages, so visitors can compare and choose." },
  faq: { label: "Questions and answers", text: "Answer what customers always ask, before they have to ask." },
  numbers: { label: "Numbers", text: "Big figures that count up, like customers served or years open." },
};

const DEFAULTS = {
  hero: () => ({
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
      { title: "First service", text: "Describe it in a sentence or two.", price: "" },
      { title: "Second service", text: "Describe it in a sentence or two.", price: "" },
      { title: "Third service", text: "Describe it in a sentence or two.", price: "" },
    ],
    button: emptyButton(),
  }),
  gallery: () => ({ title: "Gallery", images: [] }),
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
  contact: () => ({
    title: "Get in touch",
    text: "We reply quickly. Tap a button to reach us.",
    showWhatsapp: true,
    showCall: true,
    showEmail: true,
    showDirections: true,
  }),

    pricing: () => ({
    title: "Our prices",
    intro: "",
    items: [
      { name: "Basic", price: "₦10,000", note: "per order", features: "One thing included\nAnother thing included", featured: false, button: emptyButton() },
      { name: "Standard", price: "₦25,000", note: "per order", features: "Everything in Basic\nSomething extra", featured: true, button: emptyButton() },
    ],
  }),
  faq: () => ({
    title: "Common questions",
    items: [
      { question: "How do I order?", answer: "Write the answer here in a sentence or two." },
      { question: "Do you deliver?", answer: "Write the answer here in a sentence or two." },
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
  brand: "",
  font: "system",
  feel: "smooth",
  hover: "lift",
  radius: "soft",
});

export const PALETTES = [
  {
    id: "fresh",
    name: "Fresh",
    bg: "#ffffff",
    text: "#0f172a",
    muted: "#64748b",
    surface: "#f1f5f9",
    accent: "#16a34a",
  },
  {
    id: "warm",
    name: "Warm",
    bg: "#fff8f0",
    text: "#2b1d14",
    muted: "#7c6a5c",
    surface: "#ffedd5",
    accent: "#ea580c",
  },
  {
    id: "ocean",
    name: "Ocean",
    bg: "#ffffff",
    text: "#0b1b33",
    muted: "#5b6b82",
    surface: "#eaf1fb",
    accent: "#2563eb",
  },
  {
    id: "rose",
    name: "Rose",
    bg: "#fff5f6",
    text: "#4c0519",
    muted: "#8b5563",
    surface: "#ffe4e6",
    accent: "#e11d48",
  },
  {
    id: "night",
    name: "Night",
    bg: "#0b0b0c",
    text: "#f5f5f4",
    muted: "#a1a1aa",
    surface: "#18181b",
    accent: "#b6ff3b",
  },
  {
    id: "gold",
    name: "Gold",
    bg: "#0f0d0a",
    text: "#f7f1e3",
    muted: "#b7a98e",
    surface: "#1a1610",
    accent: "#d4a017",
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
    id: "poppins",
    name: "Poppins and Inter",
    note: "Modern and friendly. Small download.",
    heading: '"Poppins", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
    google: "family=Poppins:wght@600;700&family=Inter:wght@400;500;600",
  },
  {
    id: "playfair",
    name: "Playfair and Inter",
    note: "Elegant. Good for beauty, fashion and events.",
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

export const RADII = [
  { id: "square", name: "Sharp", value: "4px" },
  { id: "soft", name: "Soft", value: "14px" },
  { id: "round", name: "Round", value: "28px" },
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
export function migrate(project) {
  if (project.version === STUDIO_VERSION) return project;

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
    version: STUDIO_VERSION,
    business: { ...defaultBusiness(), ...project.business },
    look: { ...defaultLook(), ...project.look },
    pages: [{ id: "home", title: "Home", description: "", sections }],
    nav,
  };
}

export const isProject = (p) =>
  Boolean(
    p &&
    p.business &&
    p.look &&
    ((p.version === 1 && Array.isArray(p.sections)) ||
      (p.version === STUDIO_VERSION &&
        Array.isArray(p.pages) &&
        p.pages.length > 0 &&
        Array.isArray(p.nav)))
  );


  export const moveItem = (items, index, delta) => {
  const target = index + delta;
  if (target < 0 || target >= items.length) return items;

  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
};

// Every button a section can contain, so the checks and the site map see them all
export const sectionButtons = (s) =>
  [s.primary, s.secondary, s.button, ...(Array.isArray(s.items) ? s.items.map((i) => i.button) : [])].filter(
    (btn) => btn && String(btn.label || "").trim()
  );