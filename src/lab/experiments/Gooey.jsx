import { useEffect, useId, useState } from "react";
import { motion } from "motion/react";
import { Camera, Folder, Heart, Mail, Music, Plus } from "lucide-react";

const ITEMS = [
  { icon: Mail, label: "Mail" },
  { icon: Camera, label: "Camera" },
  { icon: Music, label: "Music" },
  { icon: Folder, label: "Files" },
  { icon: Heart, label: "Saved" },
];

// fan the items out along a half circle: left, over the top, to the right
function spot(i, distance) {
  const angle = Math.PI + (i / (ITEMS.length - 1)) * Math.PI;
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance };
}

export default function Gooey({ distance = 110, goo = 9, stagger = 0.05, demo = false }) {
  const filterId = useId().replace(/:/g, "");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    if (!demo) return undefined;
    const id = setInterval(() => setOpen((o) => !o), 1800);
    return () => clearInterval(id);
  }, [demo]);

  const reach = demo ? distance * 0.7 : distance;

  // the same target is used by the blob and by its icon, so they stay in sync
  const move = (i) => ({
    ...(open ? spot(i, reach) : { x: 0, y: 0 }),
    scale: open ? 1 : 0.5,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 13,
      delay: open ? i * stagger : (ITEMS.length - 1 - i) * stagger * 0.5,
    },
  });

  return (
    <div className="relative h-full w-full overflow-hidden">
      <svg aria-hidden className="absolute h-0 w-0">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation={goo} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* blobs: the filter merges them into liquid */}
      <div style={{ filter: `url(#${filterId})` }} className="absolute inset-0">
        <div className="absolute bottom-16 left-1/2 h-0 w-0">
          <div className="absolute -top-8 -left-8 h-16 w-16 rounded-full bg-accent" />
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={false}
              animate={move(i)}
              className="absolute -top-6 -left-6 h-12 w-12 rounded-full bg-accent"
            />
          ))}
        </div>
      </div>

      {/* icons: same positions, no filter, so they stay sharp */}
      <div className="absolute bottom-16 left-1/2 h-0 w-0">
        {ITEMS.map((item, i) => (
          <motion.button
            key={item.label}
            type="button"
            initial={false}
            animate={move(i)}
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            aria-label={item.label}
            onClick={() => setPicked(item.label)}
            className="absolute -top-6 -left-6 grid h-12 w-12 place-items-center rounded-full text-ink"
          >
            <item.icon size={20} />
          </motion.button>
        ))}

        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="absolute -top-8 -left-8 grid h-16 w-16 place-items-center rounded-full text-ink"
        >
          <Plus size={26} />
        </motion.button>
      </div>

      {!demo && (
        <p className="label absolute inset-x-0 top-6 text-center">
          {picked ? `Opened ${picked}` : "Tap the plus"}
        </p>
      )}
    </div>
  );
}
