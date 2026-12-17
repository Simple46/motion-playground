import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Calendar, Camera, Compass, Folder, Mail, Music, Settings } from "lucide-react";

const ITEMS = [
  { icon: Compass, label: "Explore" },
  { icon: Mail, label: "Mail" },
  { icon: Calendar, label: "Calendar" },
  { icon: Camera, label: "Camera" },
  { icon: Music, label: "Music" },
  { icon: Folder, label: "Files" },
  { icon: Settings, label: "Settings" },
];

function DockIcon({ mouseX, params, icon: Icon, label }) {
  const ref = useRef(null);

  // horizontal distance from the pointer to this icon's centre
  const distance = useTransform(mouseX, (pointer) => {
    const rect = ref.current?.getBoundingClientRect();
    return rect ? pointer - rect.x - rect.width / 2 : Infinity;
  });

  // closer means bigger, along a smooth bell curve
  const size = useTransform(distance, (d) => {
    const { base, magnify, range } = params.current;
    const t = Math.max(0, 1 - Math.abs(d) / range);
    return base + (magnify - base) * (t * t * (3 - 2 * t));
  });

  const smooth = useSpring(size, { mass: 0.1, stiffness: 170, damping: 14 });

  return (
    <motion.div
      ref={ref}
      style={{ width: smooth, height: smooth }}
      className="group relative grid aspect-square place-items-center rounded-2xl bg-gradient-to-b from-paper/25 to-paper/10 text-paper"
    >
      <Icon className="h-1/2 w-1/2" />
      <span className="pointer-events-none absolute -top-9 rounded-lg bg-paper px-2 py-1 text-xs font-bold whitespace-nowrap text-ink opacity-0 transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </motion.div>
  );
}

export default function Dock({ base = 48, magnify = 96, range = 150, demo = false }) {
  const mouseX = useMotionValue(Infinity);
  const dockRef = useRef(null);

  // smaller values in the card preview
  const size = demo ? 34 : base;
  const big = demo ? 62 : magnify;
  const reach = demo ? 90 : range;

  const params = useRef({ base: size, magnify: big, range: reach });
  useEffect(() => {
    params.current = { base: size, magnify: big, range: reach };
  });

  // demo mode: a pretend cursor sweeps back and forth
  useEffect(() => {
    if (!demo) return undefined;

    const rect = dockRef.current.getBoundingClientRect();
    const sweep = animate(mouseX, [rect.left + 20, rect.right - 20, rect.left + 20], {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    });

    return () => {
      sweep.stop();
      mouseX.set(Infinity);
    };
  }, [demo, mouseX]);

  return (
    <div className="relative flex h-full w-full items-end justify-center bg-gradient-to-br from-accent/10 via-transparent to-paper/5 pb-8">
      {!demo && (
        <p className="label absolute top-6 left-1/2 -translate-x-1/2">Hover the dock</p>
      )}

      <div
        ref={dockRef}
        onPointerMove={(e) => {
          if (!demo) mouseX.set(e.clientX);
        }}
        onPointerLeave={() => {
          if (!demo) mouseX.set(Infinity);
        }}
        style={{ height: size + 24 }}
        className="flex touch-none items-end gap-2 rounded-3xl border border-paper/15 bg-paper/10 px-3 pb-3 backdrop-blur-md"
      >
        {ITEMS.map((item) => (
          <DockIcon key={item.label} mouseX={mouseX} params={params} {...item} />
        ))}
      </div>
    </div>
  );
}
