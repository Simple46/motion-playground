import { Cake, GraduationCap, Heart, MoonStar, Sparkles } from "lucide-react";
import BirthdayScene from "./scenes/BirthdayScene";
import NewYearScene from "./scenes/NewYearScene";
import EidScene from "./scenes/EidScene";
import GraduationScene from "./scenes/GraduationScene";
import ThanksScene from "./scenes/ThanksScene";

export const THEMES = [
  { id: "gold", name: "Gold", color: "#f5c451" },
  { id: "emerald", name: "Emerald", color: "#34d399" },
  { id: "rose", name: "Rose", color: "#fb7185" },
  { id: "sky", name: "Sky", color: "#60a5fa" },
  { id: "violet", name: "Violet", color: "#a78bfa" },
  { id: "coral", name: "Coral", color: "#fb923c" },
];

export const themeColor = (id, fallback) =>
  (THEMES.find((t) => t.id === id) ?? THEMES.find((t) => t.id === fallback) ?? THEMES[0])
    .color;

const named = (phrase, to) => (to ? `${phrase}, ${to}` : phrase);

export const OCCASIONS = {
  birthday: {
    id: "birthday",
    name: "Birthday",
    title: "Happy Birthday",
    icon: Cake,
    theme: "coral",
    Scene: BirthdayScene,
    greet: (to) => `${named("Happy birthday", to)}!`,
    samples: [
      "Happy birthday! Wishing you good health, joy and every blessing in this new year of your life. Enjoy your day, you deserve it.",
      "Another year older and still the best! May this year bring you everything your heart desires. Eat the cake, dance a little, and celebrate big.",
      "Today is all about you. Thank you for being such a kind and real friend. May your days be full of laughter and peace.",
    ],
  },
  newyear: {
    id: "newyear",
    name: "New Year",
    title: "Happy New Year",
    icon: Sparkles,
    theme: "gold",
    Scene: NewYearScene,
    greet: (to) => `${named("Happy New Year", to)}!`,
    samples: [
      "Happy New Year! May this year bring you good health, open doors and plenty of reasons to smile. Thank you for being part of my last year.",
      "New year, new chapters. I pray that every dream you are working on comes true. Wishing you peace, progress and joy.",
      "Cheers to a fresh start! May your year be filled with good news, great people and big wins.",
    ],
  },
  eid: {
    id: "eid",
    name: "Eid Mubarak",
    title: "Eid Mubarak",
    icon: MoonStar,
    theme: "emerald",
    Scene: EidScene,
    greet: (to) => `${named("Eid Mubarak", to)}!`,
    samples: [
      "Eid Mubarak! May Allah accept your fasting and prayers, forgive your sins and fill your home with peace and joy.",
      "Wishing you and your family a blessed Eid. May your day be full of love, good food and happy moments. Taqabbal Allahu minna wa minkum.",
      "Eid Mubarak to you and your loved ones. May this special day bring you happiness and many more blessings to come.",
    ],
  },
  graduation: {
    id: "graduation",
    name: "Graduation",
    title: "Congratulations",
    icon: GraduationCap,
    theme: "sky",
    Scene: GraduationScene,
    greet: (to) => `${named("Congratulations", to)}!`,
    samples: [
      "Congratulations, graduate! All the late nights and hard work paid off. I am so proud of you. The best is still ahead.",
      "You did it! A big congratulations on your graduation. May this achievement open great doors and lead you to wonderful things.",
      "Well done on this big milestone. Your effort, patience and focus inspire me. Celebrate today, you earned every bit of it.",
    ],
  },
  thanks: {
    id: "thanks",
    name: "Thank you",
    title: "Thank you",
    icon: Heart,
    theme: "rose",
    Scene: ThanksScene,
    greet: (to) => `${named("Thank you", to)}.`,
    samples: [
      "Thank you for everything you do. Your kindness and support mean more to me than I can say. I am truly grateful for you.",
      "I wanted you to know how much I appreciate you. Thank you for always being there when it mattered. You make a real difference.",
      "Thank you for your time, your help and your heart. Because of you, my days are brighter. I appreciate you.",
    ],
  },
};

export const OCCASION_LIST = Object.values(OCCASIONS);

export const blankCard = (occasion, previous) => ({
  occasion,
  to: previous?.to ?? "",
  from: previous?.from ?? "",
  message: OCCASIONS[occasion].samples[0],
  theme: OCCASIONS[occasion].theme,
  voice: previous?.voice ?? true,
});

// used by the Lab, so every demo has a name and a message
export const sampleCard = (occasion) => ({
  ...blankCard(occasion),
  to: "Eleha Alhaji",
  from: "Alhaji",
});
