import {
  Droplets,
  Flashlight as FlashlightIcon,
  Layers,
  Lightbulb,
  PanelBottom,
  PlaneTakeoff,
} from "lucide-react";

import SplitFlap from "../lab/experiments/SplitFlap";
import PullCord from "../lab/experiments/PullCord";
import Flashlight from "../lab/experiments/Flashlight";
import Dock from "../lab/experiments/Dock";
import Gooey from "../lab/experiments/Gooey";
import CardDeck from "../lab/experiments/CardDeck";

import splitFlapSource from "../lab/experiments/SplitFlap.jsx?raw";
import pullCordSource from "../lab/experiments/PullCord.jsx?raw";
import flashlightSource from "../lab/experiments/Flashlight.jsx?raw";
import dockSource from "../lab/experiments/Dock.jsx?raw";
import gooeySource from "../lab/experiments/Gooey.jsx?raw";
import cardDeckSource from "../lab/experiments/CardDeck.jsx?raw";
import { batchTwo } from "./labMore";
import { batchThree } from "./labThree";
import { batchFour } from "./labCelebrate";
import { batchFive } from "./labExtras";
import { batchSix } from "./labCards";

export const defaultValues = (item) =>
  Object.fromEntries(item.controls.map((c) => [c.key, c.defaultValue]));

const seconds = (v) => `${v.toFixed(2)}s`;
const px = (v) => `${v}px`;

const batchOne = [
  {
    id: "split-flap",
    title: "Split-flap board",
    blurb: "Letters flip through the alphabet like an airport departures board.",
    icon: PlaneTakeoff,
    tags: ["Text", "3D"],
    difficulty: "Medium",
    needs: "Motion only",
    Component: SplitFlap,
    source: splitFlapSource,
    file: "lab/experiments/SplitFlap.jsx",
    controls: [
      {
        key: "flipTime",
        label: "Flip time",
        hint: "How long each flip takes.",
        min: 0.05,
        max: 0.3,
        step: 0.01,
        defaultValue: 0.12,
        format: seconds,
      },
      {
        key: "stagger",
        label: "Stagger",
        hint: "Delay between neighbouring letters.",
        min: 0,
        max: 0.12,
        step: 0.01,
        defaultValue: 0.03,
        format: seconds,
      },
      {
        key: "auto",
        type: "toggle",
        label: "Auto cycle",
        hint: "Change the message every few seconds.",
        defaultValue: true,
      },
    ],
    notes: [
      "Every cell walks through the alphabet one letter at a time until it reaches its target, which is what makes it look mechanical.",
      "A flip is four layers: the static top and bottom halves, plus two hinged flaps that rotate on rotateX.",
      "Each half shows a glyph twice its height, anchored top or bottom, so the two halves line up into one letter.",
      "A unique key per flip restarts the animation, so a new flip never reuses a finished one.",
    ],
  },
  {
    id: "pull-cord",
    title: "Pull cord",
    blurb: "Drag the cord and the room lights up. Let go and it wobbles back.",
    icon: Lightbulb,
    tags: ["Gesture", "Physics"],
    difficulty: "Easy",
    needs: "Motion only",
    Component: PullCord,
    source: pullCordSource,
    file: "lab/experiments/PullCord.jsx",
    controls: [
      {
        key: "threshold",
        label: "Pull distance",
        hint: "How far to pull before it switches.",
        min: 40,
        max: 110,
        step: 1,
        defaultValue: 70,
        format: px,
      },
      {
        key: "wobble",
        label: "Damping",
        hint: "Lower values wobble for longer.",
        min: 3,
        max: 25,
        step: 1,
        defaultValue: 8,
      },
      {
        key: "glow",
        label: "Glow size",
        hint: "Size of the light that fills the room.",
        min: 120,
        max: 420,
        step: 10,
        defaultValue: 260,
        format: px,
      },
    ],
    notes: [
      "One motion value drives both the cord length and the handle position, so they can never drift apart.",
      "On release, a spring animates the value back to zero. A low damping value gives the long wobble.",
      "The switch happens only past a threshold, so a light tug does nothing, like a real cord.",
      "Focus the handle and press Enter to trigger the same pull from the keyboard.",
    ],
  },
  {
    id: "flashlight",
    title: "Flashlight",
    blurb: "Your cursor is a torch that reveals a hidden scene.",
    icon: FlashlightIcon,
    tags: ["Pointer"],
    difficulty: "Easy",
    needs: "Motion only",
    Component: Flashlight,
    source: flashlightSource,
    file: "lab/experiments/Flashlight.jsx",
    controls: [
      {
        key: "radius",
        label: "Beam size",
        hint: "Radius of the light.",
        min: 60,
        max: 320,
        step: 5,
        defaultValue: 150,
        format: px,
      },
      {
        key: "lag",
        label: "Follow speed",
        hint: "Higher values follow the pointer more tightly.",
        min: 50,
        max: 500,
        step: 10,
        defaultValue: 200,
      },
      {
        key: "glow",
        type: "toggle",
        label: "Soft glow",
        hint: "A warm halo around the beam.",
        defaultValue: true,
      },
    ],
    notes: [
      "The bright scene sits on top of a dim copy, and a radial-gradient mask decides where it shows through.",
      "The pointer position is two motion values, animated with a spring, so the light trails slightly behind your hand.",
      "useMotionTemplate builds the mask string from those values, so it updates every frame without re-rendering.",
      "Until you move, the light wanders by itself, so touch screens and idle visitors still see something.",
    ],
  },
  {
    id: "dock",
    title: "Dock magnification",
    blurb: "Icons swell as your cursor approaches, like the macOS dock.",
    icon: PanelBottom,
    tags: ["Pointer"],
    difficulty: "Medium",
    needs: "Motion only",
    Component: Dock,
    source: dockSource,
    file: "lab/experiments/Dock.jsx",
    controls: [
      {
        key: "base",
        label: "Icon size",
        hint: "Resting size.",
        min: 36,
        max: 64,
        step: 1,
        defaultValue: 48,
        format: px,
      },
      {
        key: "magnify",
        label: "Magnified size",
        hint: "Size of the icon under the cursor.",
        min: 72,
        max: 140,
        step: 2,
        defaultValue: 96,
        format: px,
      },
      {
        key: "range",
        label: "Reach",
        hint: "How far the effect spreads to neighbours.",
        min: 80,
        max: 260,
        step: 5,
        defaultValue: 150,
        format: px,
      },
    ],
    notes: [
      "Each icon measures its horizontal distance to the pointer, then turns it into a size along a smooth bell curve.",
      "A spring smooths that size, so icons never jump when you move quickly.",
      "The settings live in a ref, so changing a slider takes effect immediately without rebuilding the transforms.",
      "Only width and height change here. They are the one case where animating size is the whole point.",
    ],
  },
  {
    id: "gooey-menu",
    title: "Gooey menu",
    blurb: "Buttons split off a blob like liquid.",
    icon: Droplets,
    tags: ["SVG"],
    difficulty: "Advanced",
    needs: "Motion only",
    Component: Gooey,
    source: gooeySource,
    file: "lab/experiments/Gooey.jsx",
    controls: [
      {
        key: "distance",
        label: "Distance",
        hint: "How far the buttons travel.",
        min: 70,
        max: 160,
        step: 1,
        defaultValue: 110,
        format: px,
      },
      {
        key: "goo",
        label: "Gooeyness",
        hint: "Blur strength. Higher values make thicker bridges.",
        min: 3,
        max: 16,
        step: 1,
        defaultValue: 9,
      },
      {
        key: "stagger",
        label: "Stagger",
        hint: "Delay between buttons.",
        min: 0,
        max: 0.12,
        step: 0.01,
        defaultValue: 0.05,
        format: seconds,
      },
    ],
    notes: [
      "An SVG filter blurs the circles, then a colour matrix cranks up the alpha contrast. Touching circles merge into one shape.",
      "The icons live in a second layer at the same positions with no filter, so they stay sharp.",
      "Both layers use the same animation target for each item, which keeps blobs and icons in sync.",
      "The filter id comes from useId, so two menus on one page never share a filter.",
    ],
  },
  {
    id: "card-deck",
    title: "Card deck",
    blurb: "Swipe a stack of cards that never runs out. Fan them out like a hand.",
    icon: Layers,
    tags: ["Gesture", "Physics"],
    difficulty: "Medium",
    needs: "Motion only",
    Component: CardDeck,
    source: cardDeckSource,
    file: "lab/experiments/CardDeck.jsx",
    controls: [
      {
        key: "threshold",
        label: "Swipe distance",
        hint: "How far to drag before a card leaves.",
        min: 50,
        max: 200,
        step: 5,
        defaultValue: 100,
        format: px,
      },
      {
        key: "tilt",
        label: "Stack tilt",
        hint: "How messy the stack looks.",
        min: 0,
        max: 12,
        step: 1,
        defaultValue: 4,
        format: (v) => `${v}°`,
      },
      {
        key: "fan",
        type: "toggle",
        label: "Fan out",
        hint: "Spread the cards like a hand.",
        defaultValue: false,
      },
    ],
    notes: [
      "The swiped card is removed with an exit animation, and a brand new copy is added to the back of the queue. That is what makes the deck endless.",
      "AnimatePresence's custom prop tells the exiting card which way to fly, even though it has already left the tree.",
      "A fast flick counts too, using the drag velocity, not just the distance.",
      "A card that isn't dragged far enough springs back, and the arrow keys and buttons work as alternatives.",
    ],
  },
];

export const lab = [
  ...batchOne,
  ...batchTwo,
  ...batchThree,
  ...batchFour,
  ...batchFive,
  ...batchSix,
];
