/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useRef, useState } from "react";
import { motion, useAnimationControls } from "motion/react";
import { useMotionPrefs } from "./MotionPrefs";

const PageTransitionContext = createContext(() => {});
export const useGoTo = () => useContext(PageTransitionContext);

const ease = [0.76, 0, 0.24, 1];
const HIDDEN = "inset(100% 0% 0% 0%)";
const COVER = "inset(0% 0% 0% 0%)";
const REVEAL = "inset(0% 0% 100% 0%)";

const layer = (coverDelay, revealDelay) => ({
  hidden: { clipPath: HIDDEN },
  cover: {
    clipPath: COVER,
    transition: { duration: 0.55, ease, delay: coverDelay },
  },
  reveal: {
    clipPath: REVEAL,
    transition: { duration: 0.55, ease, delay: revealDelay },
  },
});

export function PageTransitionProvider({ children }) {
  const controls = useAnimationControls();
  const busy = useRef(false);
  const [title, setTitle] = useState("");
  const { reduced } = useMotionPrefs();

  const goTo = async (id, label = id) => {
    const el = document.getElementById(id);
    if (!el || busy.current) return;

    if (reduced) {
      el.scrollIntoView({ behavior: "instant" });
      return;
    }

    busy.current = true;
    setTitle(label);
    await controls.start("cover");
    el.scrollIntoView({ behavior: "instant" });
    await new Promise((r) => setTimeout(r, 150));
    await controls.start("reveal");
    controls.set("hidden");
    busy.current = false;
  };

  return (
    <PageTransitionContext.Provider value={goTo}>
      {children}

      <motion.div
        initial="hidden"
        animate={controls}
        variants={{ hidden: {}, cover: {}, reveal: {} }}
        className="pointer-events-none fixed inset-0 z-[90]"
      >
        {/* lime layer (leads in, trails out) */}
        <motion.div
          variants={layer(0, 0.12)}
          className="absolute inset-0 bg-lime"
        />
        {/* ink layer (trails in, leads out) with the section name */}
        <motion.div
          variants={layer(0.12, 0)}
          className="absolute inset-0 grid place-items-center bg-ink"
        >
          <p className="text-[14vw] md:text-[10vw] font-bold uppercase tracking-tighter text-lime">
            {title}
          </p>
        </motion.div>
      </motion.div>
    </PageTransitionContext.Provider>
  );
}
