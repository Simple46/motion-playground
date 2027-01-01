import { Cake, GraduationCap, Heart, MoonStar, Sparkles } from "lucide-react";

import {
  BirthdayCardLab,
  EidCardLab,
  GraduationCardLab,
  NewYearCardLab,
  ThanksCardLab,
} from "../lab/experiments/CardExperiments";
import { OCCASIONS, THEMES } from "../cards/occasions";

import cardSource from "../lab/experiments/CardExperiments.jsx?raw";

const colourFor = (occasion) =>
  THEMES.findIndex((t) => t.id === OCCASIONS[occasion].theme) + 1;

const colour = (occasion) => ({
  key: "colour",
  label: "Colour",
  hint: "The card's accent colour. In your own card you can pick any of these six.",
  min: 1,
  max: THEMES.length,
  step: 1,
  defaultValue: colourFor(occasion),
  format: (v) => THEMES[v - 1].name,
});

const shared = {
  tags: ["Celebration", "Personal", "Share"],
  difficulty: "Medium",
  needs: "Motion + your own message, no backend",
  source: cardSource,
  file: "lab/experiments/CardExperiments.jsx",
};

export const batchSix = [
  {
    ...shared,
    id: "birthday-card",
    title: "Birthday card",
    blurb:
      "Blow out the candles, watch the confetti, then read a message written just for you. Make your own and send the link.",
    icon: Cake,
    Component: BirthdayCardLab,
    controls: [colour("birthday")],
    notes: [
      "The whole card, including the name and the message, is packed into the link after the # sign. There is no server and nothing is stored.",
      "The ritual waits for your tap on purpose. Blowing out the candles is the moment that makes a birthday card feel like a birthday card.",
      "After the candles go out: a puff of air, two party poppers, confetti, and the browser voice saying happy birthday with the name.",
      "When the message card rises, balloons start to drift up slowly behind it.",
    ],
  },
  {
    ...shared,
    id: "newyear-card",
    title: "New Year card",
    blurb:
      "A 3, 2, 1 countdown, fireworks with real sound, and a voice greeting. Then your message.",
    icon: Sparkles,
    Component: NewYearCardLab,
    controls: [colour("newyear")],
    notes: [
      "It uses the same fireworks engine and sounds as the Midnight countdown experiment, with your colour in the bursts.",
      "The fireworks are loud during the ritual and go silent when the message appears, so nobody has to read over bangs.",
      "In November and December the year on screen is the coming year, and from January it is the current year.",
      "The voice speaks after the last bang, so it follows the fireworks instead of fighting them.",
    ],
  },
  {
    ...shared,
    id: "eid-card",
    title: "Eid Mubarak card",
    blurb: "Lanterns light up one by one under a glowing crescent. Then your message.",
    icon: MoonStar,
    Component: EidCardLab,
    controls: [colour("eid")],
    notes: [
      "Four lanterns light in turn, and each one plays a soft chime. The notes climb, so it feels like something is arriving.",
      "The crescent is a circle with a second circle cut out of it using an SVG mask, so it needs no image.",
      "The Arabic (عيد مبارك) is real text, so it stays sharp, and the English is shown under it.",
      "The lanterns keep swaying behind the message, so the card still feels alive while it is being read.",
    ],
  },
  {
    ...shared,
    id: "graduation-card",
    title: "Graduation card",
    blurb: "A cap is tossed into the air, spins, and lands. Then your congratulations.",
    icon: GraduationCap,
    Component: GraduationCardLab,
    controls: [colour("graduation")],
    notes: [
      "The toss is one animation with five heights: up fast, slow at the top, down, a small bounce, and rest. Slow at the top is what makes it look like gravity.",
      "The cap spins exactly two full turns, so it always lands the right way up.",
      "A ring of sparks bursts at the highest point, and the lettering springs in when the cap lands.",
      "All the distances use container units, so the toss looks the same on a phone and on a large screen.",
    ],
  },
  {
    ...shared,
    id: "thanks-card",
    title: "Thank-you card",
    blurb:
      "A gift box shakes, the lid flies off, and hearts rise in the light. For any kind of appreciation.",
    icon: Heart,
    Component: ThanksCardLab,
    controls: [colour("thanks")],
    notes: [
      "The box shakes first, so you feel it build up before the lid flies off.",
      "The light rays are a repeating conic gradient that turns slowly, with a soft mask so the edges fade out.",
      "The hearts are plain SVG paths, each with its own size and speed, so they never rise in a line.",
      "Use this one for anything that is not a birthday or a holiday: thanks for help, a gift, a favour, a good year of work.",
    ],
  },
];
