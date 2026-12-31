import { Crosshair, Grid3x3, Hash, Music, Puzzle } from "lucide-react";

import MemoryMatrix from "../arcade/games/MemoryMatrix";
import NumberNinja from "../arcade/games/NumberNinja";
import FocusFrenzy from "../arcade/games/FocusFrenzy";
import PatternDetective from "../arcade/games/PatternDetective";
import EchoMemory from "../arcade/games/EchoMemory";

export const arcade = [
  {
    id: "memory-matrix",
    title: "Memory Matrix",
    skill: "Visual memory",
    blurb: "Squares glow for a moment. Tap where they were.",
    icon: Grid3x3,
    Component: MemoryMatrix,
    howTo: [
      "Watch the squares light up.",
      "Tap them all, in any order.",
      "The grid grows as you improve.",
    ],
  },
  {
    id: "number-ninja",
    title: "Number Ninja",
    skill: "Working memory",
    blurb: "Numbers flash by. Answer a question about them.",
    icon: Hash,
    Component: NumberNinja,
    howTo: [
      "Remember each number as it flashes.",
      "Answer the question that follows.",
      "Later rounds ask for the sum.",
    ],
  },
  {
    id: "focus-frenzy",
    title: "Focus Frenzy",
    skill: "Attention and speed",
    blurb: "Tap only the shapes that match the rule. 45 seconds.",
    icon: Crosshair,
    Component: FocusFrenzy,
    howTo: [
      "Read the rule at the top.",
      "Tap every shape that matches.",
      "A wrong tap costs 3 seconds.",
    ],
  },
  {
    id: "pattern-detective",
    title: "Pattern Detective",
    skill: "Logic",
    blurb: "Spot the rule and pick what comes next.",
    icon: Puzzle,
    Component: PatternDetective,
    howTo: [
      "Study the pattern.",
      "Pick what comes next.",
      "We show the rule after every answer.",
    ],
  },
  {
    id: "echo-memory",
    title: "Echo Memory",
    skill: "Sequence memory",
    blurb: "Watch, listen, then repeat the growing sequence.",
    icon: Music,
    Component: EchoMemory,
    howTo: [
      "Watch and listen to the pads.",
      "Repeat the sequence in order.",
      "It grows by one every round.",
    ],
  },
];
