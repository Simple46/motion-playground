import { useEffect } from "react";

// Scrolls an element up and down on its own (used by the hover previews)
export function useDemoScroll(ref, enabled, speed = 0.00045) {
  useEffect(() => {
    if (!enabled) return undefined;

    const el = ref.current;
    let frame;

    const loop = (now) => {
      const max = el.scrollHeight - el.clientHeight;
      el.scrollTop = ((Math.sin(now * speed - Math.PI / 2) + 1) / 2) * max;
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [ref, enabled, speed]);
}
