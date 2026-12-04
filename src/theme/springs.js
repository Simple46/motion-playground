import { motionPresets } from "./presets";

// The four theme personalities, plus a few extras to explore
const fromTheme = motionPresets.map((m) => ({
  name: m.name,
  stiffness: m.spring.stiffness,
  damping: m.spring.damping,
  mass: 1,
}));

export const springPresets = [
  ...fromTheme,
  { name: "Wobbly", stiffness: 180, damping: 8, mass: 1 },
  { name: "Stiff", stiffness: 700, damping: 40, mass: 1 },
  { name: "Heavy", stiffness: 120, damping: 20, mass: 3 },
];
