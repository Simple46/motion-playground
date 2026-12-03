/* eslint-disable react-refresh/only-export-components */
import Button from "../components/kit/Button";
import Reveal from "../components/kit/Reveal";
import Accordion from "../components/kit/Accordion";
import Tabs from "../components/kit/Tabs";
import Counter from "../components/kit/Counter";
import { Toasts, useToasts } from "../components/kit/Toasts";

import buttonSource from "../components/kit/Button.jsx?raw";
import revealSource from "../components/kit/Reveal.jsx?raw";
import accordionSource from "../components/kit/Accordion.jsx?raw";
import tabsSource from "../components/kit/Tabs.jsx?raw";
import counterSource from "../components/kit/Counter.jsx?raw";
import toastsSource from "../components/kit/Toasts.jsx?raw";

export const categories = ["All", "Interaction", "Layout", "Scroll & data"];

/* ---------- Demos ---------- */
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
export const kit = [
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
