export const palettes = [
  {
    id: "midnight-lime",
    name: "Midnight Lime",
    colors: { ink: "#0a0a0a", paper: "#f4f1ea", accent: "#b6ff3b" },
  },
  {
    id: "ocean-neon",
    name: "Ocean Neon",
    colors: { ink: "#05101f", paper: "#e6f1ff", accent: "#38bdf8" },
  },
  {
    id: "sunset-ember",
    name: "Sunset Ember",
    colors: { ink: "#120a0a", paper: "#fff1e6", accent: "#ff6b35" },
  },
  {
    id: "violet-pulse",
    name: "Violet Pulse",
    colors: { ink: "#0d0a1a", paper: "#f1ebff", accent: "#a78bfa" },
  },
  {
    id: "emerald-night",
    name: "Emerald Night",
    colors: { ink: "#06120d", paper: "#e8f7ee", accent: "#34d399" },
  },
  {
    id: "rose-studio",
    name: "Rose Studio",
    colors: { ink: "#140a10", paper: "#fdeff4", accent: "#fb7185" },
  },
  {
    id: "mono-gold",
    name: "Mono Gold",
    colors: { ink: "#0b0b0b", paper: "#fafafa", accent: "#facc15" },
  },
];

export const fontPairs = [
  {
    id: "grotesk",
    name: "Grotesk Studio",
    heading: "Space Grotesk",
    body: "Space Grotesk",
    mono: "JetBrains Mono",
  },
  {
    id: "editorial",
    name: "Editorial",
    heading: "Playfair Display",
    body: "Inter",
    mono: "IBM Plex Mono",
  },
  {
    id: "modern",
    name: "Modern Sans",
    heading: "Sora",
    body: "Inter",
    mono: "Fira Code",
  },
  {
    id: "friendly",
    name: "Friendly",
    heading: "Poppins",
    body: "Poppins",
    mono: "DM Mono",
  },
  {
    id: "technical",
    name: "Technical",
    heading: "IBM Plex Sans",
    body: "IBM Plex Sans",
    mono: "IBM Plex Mono",
  },
  {
    id: "display",
    name: "Bold Display",
    heading: "Bebas Neue",
    body: "DM Sans",
    mono: "Space Mono",
  },
  {
    id: "warm",
    name: "Warm Serif",
    heading: "DM Serif Display",
    body: "DM Sans",
    mono: "DM Mono",
  },
];

export const motionPresets = [
  {
    id: "calm",
    name: "Calm",
    note: "Slow and soft. Suits finance, wellness and editorial sites.",
    spring: { type: "spring", stiffness: 60, damping: 18 },
    duration: 1,
    ease: [0.25, 0.1, 0.25, 1],
    stagger: 0.1,
  },
  {
    id: "smooth",
    name: "Smooth",
    note: "Balanced and polished. A safe default for most products.",
    spring: { type: "spring", stiffness: 120, damping: 20 },
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
    stagger: 0.06,
  },
  {
    id: "snappy",
    name: "Snappy",
    note: "Fast and tight. Suits dashboards and tools where speed matters.",
    spring: { type: "spring", stiffness: 400, damping: 30 },
    duration: 0.35,
    ease: [0.4, 0, 0.2, 1],
    stagger: 0.03,
  },
  {
    id: "playful",
    name: "Playful",
    note: "Bouncy overshoot. Suits kids, games and creative brands.",
    spring: { type: "spring", stiffness: 220, damping: 10 },
    duration: 0.6,
    ease: [0.34, 1.56, 0.64, 1],
    stagger: 0.09,
  },
];
