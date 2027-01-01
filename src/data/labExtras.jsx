import { Lamp, MailOpen, PartyPopper, Sunrise, Type } from "lucide-react";

import ConfettiCannon from "../lab/experiments/ConfettiCannon";
import SkyLanterns from "../lab/experiments/SkyLanterns";
import GreetingCard from "../lab/experiments/GreetingCard";
import AuroraGlow from "../lab/experiments/AuroraGlow";
import KineticHeadline from "../lab/experiments/KineticHeadline";

import confettiSource from "../lab/experiments/ConfettiCannon.jsx?raw";
import lanternSource from "../lab/experiments/SkyLanterns.jsx?raw";
import cardSource from "../lab/experiments/GreetingCard.jsx?raw";
import auroraSource from "../lab/experiments/AuroraGlow.jsx?raw";
import kineticSource from "../lab/experiments/KineticHeadline.jsx?raw";

const seconds = (v) => `${v.toFixed(1)}s`;
const one = (v) => v.toFixed(1);
const two = (v) => v.toFixed(2);
const px = (v) => `${v}px`;
const deg = (v) => `${v}°`;
const OCCASIONS = ["Eid", "New Year", "Birthday"];

export const batchFive = [
  {
    id: "confetti-cannon",
    title: "Confetti cannon",
    blurb: "Tap to fire two cannons. Paper flutters down with a party-popper bang.",
    icon: PartyPopper,
    tags: ["Celebration", "Canvas", "Pointer"],
    difficulty: "Medium",
    needs: "Canvas, no library",
    Component: ConfettiCannon,
    source: confettiSource,
    file: "lab/experiments/ConfettiCannon.jsx",
    controls: [
      {
        key: "amount",
        label: "Pieces",
        hint: "How many pieces each cannon fires.",
        min: 30,
        max: 200,
        step: 10,
        defaultValue: 90,
      },
      {
        key: "power",
        label: "Power",
        hint: "How high the cannons shoot.",
        min: 0.6,
        max: 1.5,
        step: 0.1,
        defaultValue: 1,
        format: one,
      },
      {
        key: "gravity",
        label: "Gravity",
        hint: "How quickly the paper falls.",
        min: 0.5,
        max: 2,
        step: 0.1,
        defaultValue: 1,
        format: one,
      },
    ],
    notes: [
      "Each piece flies out with a speed that is based on the stage height, so a tall stage and a short one both look right.",
      "Strong air drag slows every piece quickly, and gravity then pulls it down to a gentle, steady fall. That is what makes paper feel like paper.",
      "The flutter is one trick: each piece is squashed vertically by cos(flip), so it looks like it is turning over in the air.",
      "Two party-popper sounds are panned to the left and right speakers. The mute button is in the corner.",
    ],
  },
  {
    id: "sky-lanterns",
    title: "Sky lanterns",
    blurb:
      "Release a glowing lantern from your fingertip and watch it drift into the night.",
    icon: Lamp,
    tags: ["Celebration", "Pointer"],
    difficulty: "Easy",
    needs: "Motion only",
    Component: SkyLanterns,
    source: lanternSource,
    file: "lab/experiments/SkyLanterns.jsx",
    controls: [
      {
        key: "rate",
        label: "Release rate",
        hint: "Lanterns released each second, on their own.",
        min: 0,
        max: 1.5,
        step: 0.1,
        defaultValue: 0.5,
        format: one,
      },
      {
        key: "rise",
        label: "Rise time",
        hint: "Seconds to cross the sky.",
        min: 6,
        max: 30,
        step: 1,
        defaultValue: 14,
        format: seconds,
      },
      {
        key: "glow",
        label: "Glow",
        hint: "How strongly each lantern lights the air.",
        min: 0.2,
        max: 1,
        step: 0.05,
        defaultValue: 0.8,
        format: two,
      },
    ],
    notes: [
      "Three things happen to each lantern, and each has its own timing: it rises in a straight line, it fades in and out, and it shrinks a little.",
      "Shrinking while rising is a cheap depth effect. It makes the lantern look like it is moving away from you.",
      "The sway is a separate animation on an inner element, so it can mirror back and forth forever without fighting the rise.",
      "The flicker is a very small, quick opacity change. Anything bigger starts to look like a broken lamp.",
    ],
  },
  {
    id: "greeting-card",
    title: "Greeting card",
    blurb:
      "A card that opens in 3D, for Eid, New Year or a birthday. It leans towards your pointer.",
    icon: MailOpen,
    tags: ["Celebration", "3D", "Pointer"],
    difficulty: "Medium",
    needs: "Motion + CSS 3D",
    Component: GreetingCard,
    source: cardSource,
    file: "lab/experiments/GreetingCard.jsx",
    controls: [
      {
        key: "occasion",
        label: "Occasion",
        hint: "Changes the title and the message.",
        min: 1,
        max: 3,
        step: 1,
        defaultValue: 1,
        format: (v) => OCCASIONS[v - 1],
      },
      {
        key: "openAngle",
        label: "Open angle",
        hint: "How far the cover swings.",
        min: 100,
        max: 170,
        step: 5,
        defaultValue: 160,
        format: deg,
      },
      {
        key: "duration",
        label: "Open time",
        hint: "Seconds to open.",
        min: 0.6,
        max: 2,
        step: 0.1,
        defaultValue: 1.1,
        format: seconds,
      },
      {
        key: "tilt",
        label: "Pointer tilt",
        hint: "How much it leans towards your pointer.",
        min: 0,
        max: 20,
        step: 1,
        defaultValue: 8,
        format: deg,
      },
    ],
    notes: [
      "The cover is hinged on its left edge with transform-origin, and it rotates on the Y axis. The front and the inside of the cover are two faces back to back.",
      "backface-visibility hides whichever face is turned away, so you never see the wrong side.",
      "When the card opens, the whole pair of pages slides right by half a page, so the open card stays in the middle of the stage.",
      "The message fades in a little after the cover passes halfway, so the words appear just as the page is revealed.",
    ],
  },
  {
    id: "aurora-glow",
    title: "Aurora glow",
    blurb: "Soft northern lights that drift on their own and follow your pointer.",
    icon: Sunrise,
    tags: ["Visual", "Pointer"],
    difficulty: "Easy",
    needs: "Motion only",
    Component: AuroraGlow,
    source: auroraSource,
    file: "lab/experiments/AuroraGlow.jsx",
    controls: [
      {
        key: "blur",
        label: "Softness",
        hint: "How much the shapes melt together.",
        min: 30,
        max: 120,
        step: 5,
        defaultValue: 70,
        format: px,
      },
      {
        key: "drift",
        label: "Drift time",
        hint: "Seconds for one slow loop.",
        min: 6,
        max: 30,
        step: 1,
        defaultValue: 14,
        format: seconds,
      },
      {
        key: "intensity",
        label: "Brightness",
        hint: "How strong the light is.",
        min: 0.2,
        max: 1,
        step: 0.05,
        defaultValue: 0.7,
        format: two,
      },
    ],
    notes: [
      "It is only four coloured circles inside one container with a big CSS blur. The blur turns hard circles into soft light.",
      "Each circle drifts on a loop of a different length, so the whole picture takes a very long time to repeat and never feels mechanical.",
      "The main circle is driven by your pointer through a soft spring, so it trails behind your movement instead of snapping to it.",
      "It uses your accent colour, so it matches whatever theme you choose.",
    ],
  },
  {
    id: "kinetic-headline",
    title: "Kinetic headline",
    blurb: "Words rise out of a mask, hold, then lift away as the next line arrives.",
    icon: Type,
    tags: ["Text"],
    difficulty: "Easy",
    needs: "Motion only",
    Component: KineticHeadline,
    source: kineticSource,
    file: "lab/experiments/KineticHeadline.jsx",
    controls: [
      {
        key: "hold",
        label: "Hold time",
        hint: "Seconds each line stays.",
        min: 1,
        max: 4,
        step: 0.2,
        defaultValue: 2.2,
        format: seconds,
      },
      {
        key: "stagger",
        label: "Stagger",
        hint: "Delay between words.",
        min: 0.02,
        max: 0.2,
        step: 0.01,
        defaultValue: 0.08,
        format: two,
      },
      {
        key: "tilt",
        label: "Tilt",
        hint: "How much each word is turned before it lands.",
        min: 0,
        max: 12,
        step: 1,
        defaultValue: 6,
        format: deg,
      },
    ],
    notes: [
      "Every word sits inside a box with overflow hidden. The word slides up from below the box, so it looks like it is being pulled out of a slot.",
      "The small tilt as it rises makes it feel thrown instead of slid.",
      "The exit is faster than the entrance, and it moves up, not down. Things leaving should never make the viewer wait.",
      "The screen reader gets the whole sentence from one label, so the split words do not read out one at a time.",
    ],
  },
];
