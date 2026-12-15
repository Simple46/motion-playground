/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { useCallback, useEffect, useRef, useState } from "react";
import { Gauge, Layers, Zap } from "lucide-react";

import Button from "../components/kit/Button";
import Reveal from "../components/kit/Reveal";
import Accordion from "../components/kit/Accordion";
import Tabs from "../components/kit/Tabs";
import Counter from "../components/kit/Counter";
import { Toasts, useToasts } from "../components/kit/Toasts";
import { CartButton, Flights, useFlyToCart } from "../components/kit/FlyToCart";
import NotificationBell from "../components/kit/NotificationBell";
import CheckLoader from "../components/kit/CheckLoader";
import HoldToConfirm from "../components/kit/HoldToConfirm";
import SwipeList from "../components/kit/SwipeList";
import RollingNumber from "../components/kit/RollingNumber";
import Stepper from "../components/kit/Stepper";
import SpotlightCard from "../components/kit/SpotlightCard";
import TextScramble from "../components/kit/TextScramble";

import buttonSource from "../components/kit/Button.jsx?raw";
import revealSource from "../components/kit/Reveal.jsx?raw";
import accordionSource from "../components/kit/Accordion.jsx?raw";
import tabsSource from "../components/kit/Tabs.jsx?raw";
import counterSource from "../components/kit/Counter.jsx?raw";
import toastsSource from "../components/kit/Toasts.jsx?raw";
import flyToCartSource from "../components/kit/FlyToCart.jsx?raw";
import bellSource from "../components/kit/NotificationBell.jsx?raw";
import checkLoaderSource from "../components/kit/CheckLoader.jsx?raw";
import holdSource from "../components/kit/HoldToConfirm.jsx?raw";
import swipeSource from "../components/kit/SwipeList.jsx?raw";
import rollingSource from "../components/kit/RollingNumber.jsx?raw";
import stepperSource from "../components/kit/Stepper.jsx?raw";
import spotlightSource from "../components/kit/SpotlightCard.jsx?raw";
import scrambleSource from "../components/kit/TextScramble.jsx?raw";
import { motionKit } from "./kitMotion";

export const categories = [
  "All",
  "Commerce",
  "Feedback",
  "Interaction",
  "Effects",
  "Navigation",
  "Layout",
  "Scroll & data",
];

/* ---------- Demos ---------- */
function FlyToCartDemo() {
  const { cartRef, flights, fly, land, count, bump, reset } = useFlyToCart();
  const productRef = useRef(null);
  const look = "bg-gradient-to-br from-accent to-accent/30";

  return (
    <div className="w-full max-w-md">
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={reset}
          className="label transition-colors hover:text-accent"
          aria-label="Empty cart"
        >
          Empty cart
        </button>
        <CartButton cartRef={cartRef} count={count} bump={bump} />
      </div>

      <div className="flex items-center gap-4 rounded-3xl border border-paper/10 p-4">
        <div ref={productRef} className={`h-24 w-24 shrink-0 rounded-2xl ${look}`} />
        <div className="min-w-0 flex-1">
          <p className="font-bold">Aero Sneaker</p>
          <p className="label mt-1">₦45,000</p>
        </div>
        <Button onClick={() => fly(productRef.current, look)}>Add</Button>
      </div>

      <Flights flights={flights} onLand={land} />
    </div>
  );
}

function NotificationDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-6">
      <NotificationBell count={count} />
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => setCount((c) => c + 1)}>New notification</Button>
        <Button variant="outline" onClick={() => setCount(0)}>
          Clear
        </Button>
      </div>
    </div>
  );
}

function CheckLoaderDemo() {
  const [status, setStatus] = useState("loading");
  const timer = useRef();

  const run = useCallback((result) => {
    clearTimeout(timer.current);
    setStatus("loading");
    timer.current = setTimeout(() => setStatus(result), 1600);
  }, []);

  useEffect(() => {
    run("success");
    return () => clearTimeout(timer.current);
  }, [run]);

  return (
    <div className="flex flex-col items-center gap-6">
      <CheckLoader status={status} size={112} />
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => run("success")}>Verify</Button>
        <Button variant="outline" onClick={() => run("error")}>
          Fail
        </Button>
      </div>
    </div>
  );
}

function HoldDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <HoldToConfirm />
      <p className="label">Press and hold</p>
    </div>
  );
}

const messages = [
  { id: 1, name: "Amaka", note: "Your order has shipped" },
  { id: 2, name: "Tunde", note: "Sent you a payment request" },
  { id: 3, name: "Zainab", note: "New comment on your post" },
  { id: 4, name: "Chidi", note: "Meeting moved to 3 PM" },
];

function SwipeDemo() {
  const [items, setItems] = useState(messages);

  return (
    <div className="w-full max-w-sm">
      <SwipeList
        items={items}
        onRemove={(id) => setItems((all) => all.filter((i) => i.id !== id))}
      />
      {items.length === 0 && (
        <div className="grid place-items-center py-6">
          <Button onClick={() => setItems(messages)}>Restore messages</Button>
        </div>
      )}
      <p className="label mt-4 text-center">Swipe left to delete</p>
    </div>
  );
}

const PRICE_STEP = 12500;

function RollingDemo() {
  const [total, setTotal] = useState(45000);

  return (
    <div className="flex flex-col items-center gap-6">
      <RollingNumber
        value={total}
        prefix="₦"
        className="text-5xl font-bold text-accent"
      />
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => setTotal((t) => t + PRICE_STEP)}>Add item</Button>
        <Button
          variant="outline"
          onClick={() => setTotal((t) => Math.max(0, t - PRICE_STEP))}
        >
          Remove item
        </Button>
      </div>
    </div>
  );
}

const checkoutSteps = ["Cart", "Address", "Payment", "Done"];

function StepperDemo() {
  const [step, setStep] = useState(0);
  const last = checkoutSteps.length - 1;

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <Stepper steps={checkoutSteps} current={step} />
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>
          Back
        </Button>
        <Button onClick={() => setStep((s) => (s === last ? 0 : s + 1))}>
          {step === last ? "Restart" : "Next"}
        </Button>
      </div>
    </div>
  );
}

const spotlights = [
  { icon: Zap, title: "Fast" },
  { icon: Layers, title: "Layered" },
  { icon: Gauge, title: "Smooth" },
];

function SpotlightDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      {spotlights.map(({ icon: Icon, title }) => (
        <SpotlightCard key={title} className="p-6">
          <Icon className="mb-8 text-accent" size={26} />
          <p className="font-bold">{title}</p>
          <p className="mt-1 text-sm text-paper/60">Move your cursor over me.</p>
        </SpotlightCard>
      ))}
    </div>
  );
}

const phrases = ["Decode the interface", "Motion with meaning", "Built to be copied"];

function ScrambleDemo() {
  const [index, setIndex] = useState(0);
  const [replay, setReplay] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-6 text-center">
      <p className="min-h-[3rem] font-mono text-2xl font-bold text-accent sm:text-3xl">
        <TextScramble text={phrases[index]} trigger={replay} />
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => setIndex((i) => (i + 1) % phrases.length)}>
          Next phrase
        </Button>
        <Button variant="outline" onClick={() => setReplay((r) => r + 1)}>
          Replay
        </Button>
      </div>
    </div>
  );
}

function ButtonDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button>Get started</Button>
      <Button variant="outline">Learn more</Button>
    </div>
  );
}

function RevealDemo() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {["One", "Two", "Three"].map((label, i) => (
        <Reveal key={label} delay={i * 0.1}>
          <div className="rounded-2xl border border-paper/10 p-6 font-bold">{label}</div>
        </Reveal>
      ))}
    </div>
  );
}

const faqs = [
  {
    title: "What is Motion?",
    body: "A React animation library with gestures, layout and scroll built in.",
  },
  {
    title: "Is it fast?",
    body: "Yes. It animates transform and opacity on the GPU wherever it can.",
  },
  {
    title: "Does it respect reduced motion?",
    body: "Yes. MotionConfig can disable transforms for the whole app.",
  },
];

function AccordionDemo() {
  return (
    <div className="w-full max-w-lg">
      <Accordion items={faqs} />
    </div>
  );
}

const tabs = [
  {
    id: "design",
    label: "Design",
    content: "Pick tokens first: colors, fonts and motion.",
  },
  {
    id: "build",
    label: "Build",
    content: "Compose pages from small, themed components.",
  },
  { id: "ship", label: "Ship", content: "Export the theme and deploy in minutes." },
];

function TabsDemo() {
  return (
    <div className="w-full max-w-lg">
      <Tabs tabs={tabs} />
    </div>
  );
}

function ToastDemo() {
  const { toasts, push, dismiss } = useToasts();

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <Button onClick={() => push("Changes saved")}>Show toast</Button>
      <div className="min-h-[120px] w-full">
        <div className="flex justify-center">
          <Toasts toasts={toasts} onDismiss={dismiss} />
        </div>
      </div>
    </div>
  );
}

function CounterDemo() {
  const stats = [
    { to: 12480, suffix: "", label: "Views" },
    { to: 98, suffix: "%", label: "Satisfaction" },
    { to: 342, suffix: "+", label: "Components" },
  ];

  return (
    <div className="grid w-full gap-4 text-center sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label}>
          <p className="font-mono text-4xl font-bold text-accent">
            <Counter to={s.to} suffix={s.suffix} />
          </p>
          <p className="label mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Registry ---------- */
const baseKit = [
  {
    id: "fly-to-cart",
    category: "Commerce",
    title: "Fly to cart",
    blurb: "The product flies along an arc into the cart, which bumps when it lands.",
    file: "components/kit/FlyToCart.jsx",
    source: flyToCartSource,
    Demo: FlyToCartDemo,
    learn: [
      "The flying copy is a fixed element that travels between two getBoundingClientRect measurements. It renders in a portal so a transformed parent can never offset it.",
      "x and y use different easing, and y passes through a keyframe above both points. That bends the straight line into an arc.",
      "The cart reacts only when the item lands, so the feedback matches what the eye just saw.",
    ],
  },
  {
    id: "notification-bell",
    category: "Feedback",
    title: "Notification bell",
    blurb: "The bell swings like a real one, with a ping ring and a number that pops in.",
    file: "components/kit/NotificationBell.jsx",
    source: bellSource,
    Demo: NotificationDemo,
    learn: [
      "Rotating from the top edge (transform-origin) makes it swing like a bell instead of spinning in place.",
      "Each swing is smaller than the last (18, 16, 12, 9, 5 degrees), which fakes natural damping.",
      "The badge re-mounts with a new key on every change, so the number springs in each time.",
    ],
  },
  {
    id: "check-loader",
    category: "Feedback",
    title: "Check loader",
    blurb: "A spinner that resolves into a self-drawing tick, or a shaking cross.",
    file: "components/kit/CheckLoader.jsx",
    source: checkLoaderSource,
    Demo: CheckLoaderDemo,
    learn: [
      "pathLength animates an SVG stroke from 0 to 1, which is how a shape appears to draw itself.",
      "The circle draws first and the tick follows after a delay, so it reads as a sequence.",
      "Drawing times come from your theme, so Snappy verifies fast and Calm takes its time.",
    ],
  },
  {
    id: "hold-to-confirm",
    category: "Interaction",
    title: "Hold to confirm",
    blurb:
      "A button you must press and hold, so destructive actions are never accidental.",
    file: "components/kit/HoldToConfirm.jsx",
    source: holdSource,
    Demo: HoldDemo,
    learn: [
      "A motion value drives the fill, so nothing re-renders while you hold.",
      "Releasing early animates the progress back, so an accidental press never confirms.",
      "Two stacked labels (one clipped) keep the text readable on both the empty and filled parts. Space and Enter work too.",
    ],
  },
  {
    id: "swipe-to-delete",
    category: "Interaction",
    title: "Swipe to delete",
    blurb: "Drag a row left to reveal delete. The list closes the gap.",
    file: "components/kit/SwipeList.jsx",
    source: swipeSource,
    Demo: SwipeDemo,
    learn: [
      "Dragging is locked to the x axis with constraints at 0, so the row springs back unless you pass the threshold.",
      "useTransform maps drag distance to the red layer's opacity, so the hint grows as you pull.",
      "The layout prop lets the remaining rows slide up after one leaves.",
    ],
  },
  {
    id: "rolling-number",
    category: "Commerce",
    title: "Rolling number",
    blurb: "Odometer-style digits for prices, totals and counters.",
    file: "components/kit/RollingNumber.jsx",
    source: rollingSource,
    Demo: RollingDemo,
    learn: [
      "Each digit is a column of 0 to 9 that slides to the right offset, like an odometer.",
      "Keys are counted from the right, so a digit keeps its column when a new one appears on the left.",
      "The spring comes from your theme, so a price change can feel calm or playful.",
    ],
  },
  {
    id: "stepper",
    category: "Commerce",
    title: "Stepper",
    blurb: "Checkout progress with a filling line and self-drawing ticks.",
    file: "components/kit/Stepper.jsx",
    source: stepperSource,
    Demo: StepperDemo,
    learn: [
      "One line scales on the x axis from the left, so progress is a transform, not a width change.",
      "The tick draws itself with pathLength when a step completes.",
      "The active step pulses gently so the eye always knows where you are.",
    ],
  },
  {
    id: "spotlight-card",
    category: "Effects",
    title: "Spotlight card",
    blurb: "A glow on the surface and border that follows the cursor.",
    file: "components/kit/SpotlightCard.jsx",
    source: spotlightSource,
    Demo: SpotlightDemo,
    learn: [
      "The pointer position lives in motion values and feeds a radial gradient through useMotionTemplate.",
      "A 1px gradient wrapper makes only the border glow near the cursor.",
      "Colors come from the accent token, so it re-themes automatically.",
    ],
  },
  {
    id: "text-scramble",
    category: "Effects",
    title: "Text scramble",
    blurb: "Text decodes from random characters, left to right.",
    file: "components/kit/TextScramble.jsx",
    source: scrambleSource,
    Demo: ScrambleDemo,
    learn: [
      "Each character settles at its own time, left to right with jitter, so it reads as decoding.",
      "Text is written straight to the DOM with a ref, so there is no re-render per frame.",
      "It respects the system reduced-motion setting by showing the final text immediately.",
    ],
  },
  {
    id: "button",
    category: "Interaction",
    title: "Button",
    blurb: "A spring-powered button with two variants.",
    file: "components/kit/Button.jsx",
    source: buttonSource,
    Demo: ButtonDemo,
    learn: [
      "whileHover and whileTap give instant feedback with no state.",
      "The spring comes from your theme, so a new motion personality changes the feel.",
      "Only transform is animated, which stays smooth on low-end phones.",
    ],
  },
  {
    id: "toasts",
    category: "Interaction",
    title: "Toasts",
    blurb: "Notifications that stack, slide and clean up after themselves.",
    file: "components/kit/Toasts.jsx",
    source: toastsSource,
    Demo: ToastDemo,
    learn: [
      "popLayout lets the remaining toasts slide into place when one leaves.",
      "The layout prop animates position changes automatically.",
      "State lives in a hook, so any component can push a toast.",
    ],
  },
  {
    id: "accordion",
    category: "Layout",
    title: "Accordion",
    blurb: "Expandable panels with a rotating chevron.",
    file: "components/kit/Accordion.jsx",
    source: accordionSource,
    Demo: AccordionDemo,
    learn: [
      "AnimatePresence lets a panel animate out before it leaves the DOM.",
      "Height is animated because content size is unknown. It is not a transform, so use it sparingly.",
      "aria-expanded keeps it usable with screen readers.",
    ],
  },
  {
    id: "tabs",
    category: "Layout",
    title: "Tabs",
    blurb: "A pill that glides between tabs, with sequenced content.",
    file: "components/kit/Tabs.jsx",
    source: tabsSource,
    Demo: TabsDemo,
    learn: [
      "One shared layoutId makes the pill morph from tab to tab.",
      "useId keeps the layoutId unique when several Tabs share a page.",
      'mode="wait" finishes the exit before the next panel enters.',
    ],
  },
  {
    id: "reveal",
    category: "Scroll & data",
    title: "Reveal",
    blurb: "Fade and rise any element as it enters the screen.",
    file: "components/kit/Reveal.jsx",
    source: revealSource,
    Demo: RevealDemo,
    replayable: true,
    learn: [
      "whileInView plays once when the element enters the viewport.",
      "The negative margin triggers it slightly early so it never feels late.",
      "Wrap anything and stagger a group with the delay prop.",
    ],
  },
  {
    id: "counter",
    category: "Scroll & data",
    title: "Counter",
    blurb: "A number that counts up when it becomes visible.",
    file: "components/kit/Counter.jsx",
    source: counterSource,
    Demo: CounterDemo,
    replayable: true,
    learn: [
      "animate() drives a plain number, with no state updates per frame.",
      "Writing to textContent through a ref avoids 60 re-renders a second.",
      "useInView starts the count only when the number is on screen.",
    ],
  },
];

export const kit = [...motionKit, ...baseKit];
