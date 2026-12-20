import { motionPresets } from "../theme/presets";

export const STUDIO_VERSION = 1;

export const emptyImage = () => ({ src: "", alt: "" });
export const noLink = () => ({ type: "none", value: "", message: "" });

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
};

const MENU_LABELS = {
  hero: "Home",
  about: "About",
  services: "Services",
  gallery: "Gallery",
  testimonials: "Reviews",
  contact: "Contact",
};

const DEFAULTS = {
  hero: () => ({
    headline: "Welcome to our business",
    subheadline:
      "Tell visitors in one sentence what you do and why they should choose you.",
    primary: {
      label: "Chat on WhatsApp",
      link: { type: "whatsapp", value: "", message: "Hello, I would like to know more." },
    },
    secondary: { label: "", link: noLink() },
    image: emptyImage(),
  }),
  about: () => ({
    title: "About us",
    text: "Write a short story about your business: who you are, what you do and what makes you different.",
    points: ["", "", ""],
    image: emptyImage(),
  }),
  services: () => ({
    title: "What we offer",
    intro: "",
    items: [
      { title: "First service", text: "Describe it in a sentence or two.", price: "" },
      { title: "Second service", text: "Describe it in a sentence or two.", price: "" },
      { title: "Third service", text: "Describe it in a sentence or two.", price: "" },
    ],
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
    menu: type !== "hero",
    menuLabel: MENU_LABELS[type],
    animation: "fade-up",
    ...DEFAULTS[type](),
    ...overrides,
  };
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
    id: "section",
    label: "A section on this page",
    text: "Scrolls the visitor to another part of the page.",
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

/* ---------- Helpers ---------- */
export const isProject = (p) =>
  Boolean(
    p && p.version === STUDIO_VERSION && p.business && p.look && Array.isArray(p.sections)
  );

export const slugify = (text = "") =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
