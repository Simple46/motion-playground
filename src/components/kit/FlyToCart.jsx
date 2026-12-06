/* eslint-disable react-refresh/only-export-components */
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { useMotionTheme } from "../../hooks/useMotionTheme";

const FLIGHT_SECONDS = 0.85;
const ARC_HEIGHT = 120;

/**
 * const { cartRef, flights, fly, land, bump, count } = useFlyToCart();
 *
 * <button onClick={() => fly(imageRef.current)}>Add to cart</button>
 * <CartButton cartRef={cartRef} count={count} bump={bump} />
 * <Flights flights={flights} onLand={land} />
 */
export function useFlyToCart() {
  const cartRef = useRef(null);
  const landed = useRef(new Set());
  const [flights, setFlights] = useState([]);
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(0);

  // sourceEl: the element that should fly. look: Tailwind classes for the flying copy.
  const fly = useCallback((sourceEl, look = "bg-accent") => {
    if (!sourceEl || !cartRef.current) return;

    const from = sourceEl.getBoundingClientRect();
    const to = cartRef.current.getBoundingClientRect();

    setFlights((all) => [
      ...all,
      {
        id: crypto.randomUUID(),
        look,
        left: from.left,
        top: from.top,
        size: Math.min(from.width, from.height),
        dx: to.left + to.width / 2 - (from.left + from.width / 2),
        dy: to.top + to.height / 2 - (from.top + from.height / 2),
      },
    ]);
  }, []);

  const land = useCallback((id) => {
    if (landed.current.has(id)) return;
    landed.current.add(id);

    setFlights((all) => all.filter((f) => f.id !== id));
    setCount((c) => c + 1);
    setBump((b) => b + 1);
  }, []);

  const reset = useCallback(() => setCount(0), []);

  return { cartRef, flights, fly, land, count, bump, reset };
}

export function Flights({ flights, onLand }) {
  if (typeof document === "undefined") return null;

  return createPortal(
    flights.map((f) => {
      // peak sits above whichever point is higher, which bends the path into an arc
      const peak = Math.min(0, f.dy) - ARC_HEIGHT;

      return (
        <motion.div
          key={f.id}
          style={{
            position: "fixed",
            left: f.left,
            top: f.top,
            width: f.size,
            height: f.size,
            zIndex: 120,
            pointerEvents: "none",
          }}
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={{ x: f.dx, y: [0, peak, f.dy], scale: [1, 0.8, 0.25] }}
          transition={{
            x: { duration: FLIGHT_SECONDS, ease: "easeInOut" },
            y: {
              duration: FLIGHT_SECONDS,
              times: [0, 0.4, 1],
              ease: ["easeOut", "easeIn"],
            },
            scale: { duration: FLIGHT_SECONDS, times: [0, 0.4, 1] },
          }}
          onAnimationComplete={() => onLand(f.id)}
          className={`rounded-2xl shadow-2xl ${f.look}`}
        />
      );
    }),
    document.body
  );
}

export function CartButton({ cartRef, count, bump }) {
  const { spring } = useMotionTheme();
  const [scope, animate] = useAnimate();

  // bump the cart when an item lands
  useEffect(() => {
    if (!bump) return;
    animate(
      scope.current,
      { scale: [1, 1.3, 0.92, 1], rotate: [0, -10, 8, 0] },
      { duration: 0.5 }
    );
  }, [bump, animate, scope]);

  return (
    <button
      ref={cartRef}
      aria-label={`Cart, ${count} items`}
      className="relative grid h-12 w-12 place-items-center rounded-full border border-paper/15"
    >
      <span ref={scope} className="flex">
        <ShoppingBag size={20} />
      </span>

      <AnimatePresence mode="popLayout" initial={false}>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={spring}
            className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 font-mono text-[11px] font-bold text-ink"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
