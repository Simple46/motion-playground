import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

export default function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const { tween } = useMotionTheme();

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, to, {
      duration: tween.duration * 2,
      ease: tween.ease,
      // write straight to the DOM: no re-render on every frame
      onUpdate: (value) => {
        if (ref.current) {
          ref.current.textContent = Math.round(value).toLocaleString() + suffix;
        }
      },
    });

    return () => controls.stop();
  }, [inView, to, suffix, tween.duration, tween.ease]);

  return <span ref={ref}>0{suffix}</span>;
}
