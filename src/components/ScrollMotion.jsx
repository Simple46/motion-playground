import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "motion/react";
import { Layers, MoveDiagonal, Zap } from "lucide-react";
import SectionHeader from "./SectionHeader";

const sentence =
  "Scroll is a timeline. Every pixel you move through the page drives opacity, position and shape in real time.";

/* ---------- Word-by-word reveal ---------- */
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

function RevealText() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = sentence.split(" ");

  return (
    <p
      ref={ref}
      className="max-w-4xl text-3xl md:text-5xl font-bold leading-tight tracking-tight"
    >
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}

/* ---------- Cards from different directions ---------- */
const cards = [
  { icon: Layers, title: "From the left", x: -120, y: 0 },
  { icon: Zap, title: "From below", x: 0, y: 120 },
  { icon: MoveDiagonal, title: "From the right", x: 120, y: 0 },
];

function DirectionCards() {
  return (
    <div className="mt-32 grid gap-6 md:grid-cols-3">
      {cards.map(({ icon: Icon, title, x, y }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, x, y, rotate: x === 0 ? 0 : x > 0 ? 6 : -6 }}
          whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 16,
            delay: i * 0.15,
          }}
          className="rounded-3xl border border-white/10 bg-ink/60 p-8 backdrop-blur-sm"
        >
          <Icon className="mb-10 text-lime" size={32} />
          <p className="label mb-2">0{i + 1}</p>
          <h3 className="text-2xl font-bold">{title}</h3>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Clip-path panel that opens on scroll ---------- */
function ClipPanel() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const inset = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [90, 24]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const clipPath = useMotionTemplate`inset(${inset}% ${inset}% round ${radius}px)`;

  return (
    <div ref={ref} className="mt-32">
      <motion.div
        style={{ clipPath }}
        className="grid h-[70vh] place-items-center bg-lime text-ink"
      >
        <motion.p
          style={{ scale }}
          className="text-center text-[12vw] md:text-[9vw] font-bold leading-[0.9] tracking-tighter"
        >
          Keep
          <br />
          scrolling
        </motion.p>
      </motion.div>
    </div>
  );
}

export default function ScrollMotion() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [-160, 160]);
  const y2 = useTransform(scrollYProgress, [0, 1], [220, -220]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section
      id="scroll"
      ref={ref}
      className="relative overflow-hidden px-6 md:px-16 py-32"
    >
      {/* parallax background */}
      <motion.div
        style={{ y: y1 }}
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-lime/10 blur-[100px]"
      />
      <motion.div
        style={{ y: y2, rotate }}
        className="pointer-events-none absolute right-10 top-1/3 h-40 w-40 rounded-3xl border border-paper/20"
      />
      <motion.div
        style={{ y: y1 }}
        className="pointer-events-none absolute bottom-40 left-1/3 h-24 w-24 rounded-full border border-lime/40"
      />

      <div className="relative">
        <SectionHeader
          index="02"
          title="Scroll motion"
          blurb="Nothing here is on a timer. You are the playhead."
        />
        <RevealText />
        <DirectionCards />
        <ClipPanel />
      </div>
    </section>
  );
}
