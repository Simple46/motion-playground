/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { MotionConfig } from "motion/react";

const MotionPrefsContext = createContext({
  reduced: false,
  setReduced: () => {},
});

export const useMotionPrefs = () => useContext(MotionPrefsContext);

export function MotionPrefsProvider({ children }) {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  return (
    <MotionPrefsContext.Provider value={{ reduced, setReduced }}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>
        {children}
      </MotionConfig>
    </MotionPrefsContext.Provider>
  );
}
