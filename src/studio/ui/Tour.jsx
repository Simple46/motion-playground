/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const KEY = "mp-studio-tour";

export function tourSeen() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return true;
  }
}

export function markTourSeen() {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    /* storage unavailable */
  }
}

const STEPS = [
  {
    title: "Welcome to Studio",
    text: "In about 20 minutes you can build a real website for your business and put it online for free. We explain every step, and nothing here needs code.",
    go: null,
  },
  {
    title: "1. Your business",
    text: "Start here. Add your name, WhatsApp number, address and logo. You only type these once, and they appear everywhere on your site.",
    go: "business",
  },
  {
    title: "2. Style",
    text: "Choose colours, fonts and spacing, in light and dark mode. You can use your own colours and any Google font. Good defaults are already set.",
    go: "style",
  },
  {
    title: "3. Pages and menu",
    text: "A page is one screen of your site, like Home, Menu or Contact. Add your pages here and build the menu at the top. The site map shows how visitors move around.",
    go: "pages",
  },
  {
    title: "4. Sections",
    text: "Each page is a stack of sections: a headline, your services with icons, photos, prices, questions. Drag to reorder, tap to edit, and choose where every button goes.",
    go: "sections",
  },
  {
    title: "5. Motion",
    text: "Choose how things appear as people scroll. A calm, simple effect usually looks best, so do not use too many.",
    go: "animation",
  },
  {
    title: "6. Publish",
    text: "We check your site, you download it, and we show you how to put it online for free. The last step lists what to do after it is live.",
    go: "publish",
  },
];

export default function Tour({ onGo, onClose }) {
  const { spring } = useMotionTheme();
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  return (
    <motion.div
      role="dialog"
      aria-label="Studio tour"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-md rounded-3xl border border-accent/40 bg-ink p-5 shadow-2xl"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close the tour"
        className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full text-paper/60 transition-colors hover:text-accent"
      >
        <X size={16} />
      </button>

      <p className="label mb-2 text-accent">
        Tour · {index + 1} of {STEPS.length}
      </p>
      <h2 className="pr-8 text-xl font-bold tracking-tight">{step.title}</h2>
      <p className="mt-2 text-sm text-paper/70">{step.text}</p>

      <div className="mt-4 flex gap-1.5" aria-hidden>
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i <= index ? "bg-accent" : "bg-paper/15"}`}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {index > 0 && (
          <button
            type="button"
            onClick={() => setIndex(index - 1)}
            className="label rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent"
          >
            Back
          </button>
        )}
        {step.go && (
          <button
            type="button"
            onClick={() => onGo(step.go)}
            className="label rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent"
          >
            Take me there
          </button>
        )}
        <button
          type="button"
          onClick={() => (last ? onClose() : setIndex(index + 1))}
          className="ml-auto rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink"
        >
          {last ? "Finish" : "Next"}
        </button>
      </div>
    </motion.div>
  );
}
