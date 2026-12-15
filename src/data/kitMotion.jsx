/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from "react";

import Button from "../components/kit/Button";
import DynamicIsland from "../components/kit/DynamicIsland";
import SlideToPay from "../components/kit/SlideToPay";
import MorphMenu from "../components/kit/MorphMenu";
import PullToRefresh from "../components/kit/PullToRefresh";
import TiltShineCard, { Depth } from "../components/kit/TiltShineCard";
import { Confetti, useConfetti } from "../components/kit/Confetti";

import islandSource from "../components/kit/DynamicIsland.jsx?raw";
import slideSource from "../components/kit/SlideToPay.jsx?raw";
import menuSource from "../components/kit/MorphMenu.jsx?raw";
import pullSource from "../components/kit/PullToRefresh.jsx?raw";
import tiltSource from "../components/kit/TiltShineCard.jsx?raw";
import confettiSource from "../components/kit/Confetti.jsx?raw";

/* ---------- Demos ---------- */
function IslandDemo() {
  const [mode, setMode] = useState("idle");
  const [seconds, setSeconds] = useState(0);

  // the timer ticks only while it is showing
  useEffect(() => {
    if (mode !== "timer") return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [mode]);

  // the success state clears itself
  useEffect(() => {
    if (mode !== "success") return undefined;
    const id = setTimeout(() => setMode("idle"), 2200);
    return () => clearTimeout(id);
  }, [mode]);

  const show = (next) => {
    if (next === "timer") setSeconds(0);
    setMode(next);
  };

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="grid min-h-[96px] place-items-center">
        <DynamicIsland
          mode={mode}
          seconds={seconds}
          onAction={(action) => show(action === "accept" ? "timer" : "idle")}
        />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => show("idle")}>
          Idle
        </Button>
        <Button onClick={() => show("call")}>Call</Button>
        <Button variant="outline" onClick={() => show("timer")}>
          Timer
        </Button>
        <Button variant="outline" onClick={() => show("success")}>
          Paid
        </Button>
      </div>
    </div>
  );
}

function SlideDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <SlideToPay />
      <p className="label">Drag the handle, or focus it and press Enter</p>
    </div>
  );
}

const menuItems = [
  { label: "Home" },
  { label: "Work" },
  { label: "About" },
  { label: "Contact" },
];

function MenuDemo() {
  return (
    <div className="relative h-80 w-full max-w-sm overflow-hidden rounded-3xl border border-paper/15 bg-ink">
      <p className="label p-5">Tap the menu icon</p>
      <MorphMenu items={menuItems} />
    </div>
  );
}

const firstItems = [
  { id: 1, text: "Welcome to the feed" },
  { id: 2, text: "Drag this list down" },
  { id: 3, text: "Then let go" },
];

function PullDemo() {
  const [items, setItems] = useState(firstItems);

  const refresh = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1400));
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setItems((all) => [
      { id: Date.now(), text: `Fresh update at ${time}` },
      ...all.slice(0, 4),
    ]);
  };

  return (
    <div className="w-full max-w-sm">
      <PullToRefresh onRefresh={refresh}>
        <ul className="divide-y divide-paper/10">
          {items.map((item) => (
            <li key={item.id} className="px-5 py-4 text-sm">
              {item.text}
            </li>
          ))}
        </ul>
      </PullToRefresh>
      <p className="label mt-4 text-center">Pull down and release</p>
    </div>
  );
}

function TiltDemo() {
  return (
    <div className="w-full max-w-[18rem]">
      <TiltShineCard className="flex aspect-[16/10] flex-col justify-between p-6">
        <Depth z={60}>
          <span className="block h-8 w-11 rounded-md bg-accent/80" />
        </Depth>
        <div>
          <Depth z={40}>
            <p className="font-mono text-sm tracking-[0.2em] text-paper/80">
              4242 4242 4242 4242
            </p>
          </Depth>
          <Depth z={25} className="mt-3 flex items-center justify-between">
            <span className="label">Card holder</span>
            <span className="text-lg font-bold tracking-tight">Motion</span>
          </Depth>
        </div>
      </TiltShineCard>
    </div>
  );
}

function ConfettiDemo() {
  const { bursts, fire } = useConfetti();

  return (
    <div className="flex flex-col items-center gap-4">
      <Button onClick={(e) => fire(e.currentTarget)}>Celebrate</Button>
      <p className="label">Fires from the button</p>
      <Confetti bursts={bursts} />
    </div>
  );
}

/* ---------- Registry ---------- */
export const motionKit = [
  {
    id: "dynamic-island",
    category: "Feedback",
    title: "Dynamic island",
    blurb: "A pill that morphs between idle, call, timer and success states.",
    file: "components/kit/DynamicIsland.jsx",
    source: islandSource,
    Demo: IslandDemo,
    learn: [
      "The pill has no fixed size. The layout prop animates between whatever size each state's content needs.",
      "borderRadius is set in style, not a class, so Motion can correct it during the resize and the corners never stretch.",
      "AnimatePresence with popLayout crossfades the content while the container resizes.",
    ],
  },
  {
    id: "slide-to-pay",
    category: "Commerce",
    title: "Slide to pay",
    blurb: "A slide-to-confirm track for payments and other deliberate actions.",
    file: "components/kit/SlideToPay.jsx",
    source: slideSource,
    Demo: SlideDemo,
    learn: [
      "The handle's x is a motion value. The fill, the label fade and the progress are all derived from it with useTransform.",
      "Release before 90% and it springs back. Past it, it completes. Keyboard users press Enter or Space on the handle instead.",
      "ResizeObserver re-measures the track, so it works at any width.",
    ],
  },
  {
    id: "morph-menu",
    category: "Navigation",
    title: "Morphing menu",
    blurb:
      "A hamburger that becomes an X, with a circle of color opening from the button.",
    file: "components/kit/MorphMenu.jsx",
    source: menuSource,
    Demo: MenuDemo,
    learn: [
      "Three bars share one variant state. The top and bottom bars move 6px (bar height plus gap) toward the middle and rotate, and the middle collapses.",
      "A clip-path circle grows from the button's position, so the menu appears to come out of the button.",
      "Links stagger using your theme's stagger value. Escape closes it.",
    ],
  },
  {
    id: "pull-to-refresh",
    category: "Interaction",
    title: "Pull to refresh",
    blurb: "Pull a feed down, watch the indicator react, release to refresh.",
    file: "components/kit/PullToRefresh.jsx",
    source: pullSource,
    Demo: PullDemo,
    learn: [
      "Drag is locked to y with elastic resistance, so pulling feels heavier the further you go.",
      "useTransform fades, scales and rotates the indicator as you pull, so it feels attached to your finger.",
      "Past the threshold the content rests at a fixed distance while your async refresh runs, then springs back.",
    ],
  },
  {
    id: "tilt-shine-card",
    category: "Effects",
    title: "Tilt and shine card",
    blurb: "3D tilt with a glare that follows the pointer and parallax depth layers.",
    file: "components/kit/TiltShineCard.jsx",
    source: tiltSource,
    Demo: TiltDemo,
    learn: [
      "Pointer position becomes tilt through useTransform and useSpring, using your theme's spring.",
      "A radial-gradient glare follows the pointer and fades in on hover. It sits at a higher translateZ, so it overlays the content.",
      "Wrap pieces in Depth to place them at different distances. Closer pieces move more, which creates parallax.",
    ],
  },
  {
    id: "confetti",
    category: "Effects",
    title: "Confetti",
    blurb: "A burst of particles for success moments.",
    file: "components/kit/Confetti.jsx",
    source: confettiSource,
    Demo: ConfettiDemo,
    learn: [
      "Every particle gets its own random angle, speed, spin and lifetime, created once when the burst fires.",
      "Y uses a mid keyframe with easeOut then easeIn, which draws a rise and fall like gravity.",
      "It renders in a portal and removes itself, so there is nothing to clean up.",
    ],
  },
];
