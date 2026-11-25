import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } },
};

const letter = {
  hidden: { y: "110%", rotate: 8, opacity: 0 },
  show: {
    y: 0,
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

function Line({ text, className = "" }) {
  return (
    <span className="block overflow-hidden pb-2">
      <motion.span
        variants={container}
        initial="hidden"
        animate="show"
        className={`inline-block ${className}`}
        aria-label={text}
      >
        {text.split("").map((c, i) => (
          <motion.span
            key={i}
            variants={letter}
            className="inline-block"
            aria-hidden
          >
            {c === " " ? "\u00A0" : c}
          </motion.span>
        ))}
      </motion.span>
    </span>
  );
}

function Shape({ mx, my, depth, className, children }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 6, 0] }}
        transition={{
          duration: 5 + depth / 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 15 });
  const my = useSpring(rawY, { stiffness: 60, damping: 15 });

  const handleMove = (e) => {
    rawX.set(e.clientX / window.innerWidth - 0.5);
    rawY.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMove}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden"
    >
      {/* glow */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-lime/10 blur-[140px]" />

      {/* floating shapes */}
      <Shape mx={mx} my={my} depth={120} className="top-[18%] right-[12%]">
        <div className="w-24 h-24 md:w-36 md:h-36 rounded-full bg-lime" />
      </Shape>
      <Shape mx={mx} my={my} depth={-80} className="bottom-[22%] right-[28%]">
        <div className="w-20 h-20 md:w-28 md:h-28 rounded-3xl border-2 border-paper/40 rotate-12" />
      </Shape>
      <Shape mx={mx} my={my} depth={60} className="top-[55%] right-[6%]">
        <div
          className="w-16 h-16 md:w-24 md:h-24 bg-paper"
          style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
        />
      </Shape>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="label mb-6 relative z-10"
      >
        <span className="text-lime">●</span> Interactive showcase / Motion for
        React
      </motion.p>

      <h1 className="relative z-10 text-[15vw] md:text-[10vw] font-bold leading-[0.9] tracking-tighter">
        <Line text="Motion" />
        <Line text="Playground" className="text-lime" />
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="relative z-10 mt-8 max-w-md text-lg text-paper/60"
      >
        Motion is more than movement. Explore what happens when interfaces
        respond, transform and come alive.
      </motion.p>

      {/* scroll indicator */}
      <motion.a
        href="#micro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-6 md:left-16 flex items-center gap-3 label hover:text-lime transition-colors"
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-paper/30 pt-2">
          <motion.span
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-lime"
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
