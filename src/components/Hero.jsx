import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useMotionTheme } from "../hooks/useMotionTheme";

/* ---------- Animated headline ---------- */
function Line({ text, className = "" }) {
  const { tween, stagger } = useMotionTheme();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger * 0.6, delayChildren: 0.2 } },
  };
  const letter = {
    hidden: { y: "110%", rotate: 8, opacity: 0 },
    show: { y: 0, rotate: 0, opacity: 1, transition: tween },
  };

  return (
    <span className="block overflow-hidden pb-2">
      <motion.span
        variants={container}
        initial="hidden"
        animate="show"
        className={`inline-block ${className}`}
        aria-label={text}
      >
        {text.split("").map((char, i) => (
          <motion.span key={i} variants={letter} className="inline-block" aria-hidden>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.span>
    </span>
  );
}

/* ---------- Floating shape (parallax on mouse, bobbing on its own) ---------- */
function Shape({ mx, my, depth, className, children }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);

  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5 + depth / 10, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { config, tween, name } = useMotionTheme();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, config);
  const my = useSpring(rawY, config);

  const handleMove = (e) => {
    rawX.set(e.clientX / window.innerWidth - 0.5);
    rawY.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMove}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 md:px-16"
    >
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[140px]" />

      <Shape mx={mx} my={my} depth={120} className="top-[18%] right-[12%]">
        <div className="h-24 w-24 rounded-full bg-accent md:h-36 md:w-36" />
      </Shape>
      <Shape mx={mx} my={my} depth={-80} className="right-[28%] bottom-[22%]">
        <div className="h-20 w-20 rotate-12 rounded-3xl border-2 border-paper/40 md:h-28 md:w-28" />
      </Shape>
      <Shape mx={mx} my={my} depth={60} className="top-[55%] right-[6%]">
        <div
          className="h-16 w-16 bg-paper md:h-24 md:w-24"
          style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
        />
      </Shape>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="label relative z-10 mb-6"
      >
        <span className="text-accent">●</span> Interactive showcase / Motion for React /{" "}
        <span className="text-accent">{name}</span>
      </motion.p>

      <h1 className="relative z-10 text-[15vw] leading-[0.9] font-bold tracking-tighter md:text-[10vw]">
        <Line text="Motion" />
        <Line text="Playground" className="text-accent" />
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...tween, delay: 1.1 }}
        className="relative z-10 mt-8 max-w-md text-lg text-paper/60"
      >
        Motion is more than movement. Explore what happens when interfaces respond,
        transform and come alive.
      </motion.p>

      <motion.a
        href="#micro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="label absolute bottom-8 left-6 flex items-center gap-3 transition-colors hover:text-accent md:left-16"
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-paper/30 pt-2">
          <motion.span
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-accent"
          />
        </span>
        Scroll
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  );
}
