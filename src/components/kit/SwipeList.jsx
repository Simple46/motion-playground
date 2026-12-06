import { AnimatePresence, motion, useMotionValue, useTransform } from "motion/react";
import { Trash2 } from "lucide-react";

const THRESHOLD = -110; // px dragged left before the row is deleted

function Row({ item, onRemove }) {
  const x = useMotionValue(0);
  const hintOpacity = useTransform(x, [-120, -20, 0], [1, 0.5, 0]);
  const hintScale = useTransform(x, [-120, -40, 0], [1.2, 0.9, 0.6]);

  return (
    <motion.li
      layout
      exit={{ opacity: 0, x: -320, transition: { duration: 0.2 } }}
      className="relative overflow-hidden rounded-2xl"
    >
      {/* revealed behind the row */}
      <motion.div
        style={{ opacity: hintOpacity }}
        className="absolute inset-0 flex items-center justify-end rounded-2xl bg-red-500/90 pr-6 text-white"
      >
        <motion.span style={{ scale: hintScale }} className="flex">
          <Trash2 size={20} />
        </motion.span>
      </motion.div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.6, right: 0.05 }}
        style={{ x }}
        onDragEnd={(_, info) => {
          if (info.offset.x < THRESHOLD) onRemove(item.id);
        }}
        className="relative flex cursor-grab items-center gap-3 rounded-2xl border border-paper/10 bg-ink p-4 active:cursor-grabbing"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-bold text-ink">
          {item.name[0]}
        </span>
        <div className="min-w-0">
          <p className="truncate font-bold">{item.name}</p>
          <p className="truncate text-sm text-paper/60">{item.note}</p>
        </div>
      </motion.div>
    </motion.li>
  );
}

// items: [{ id, name, note }]
export default function SwipeList({ items, onRemove }) {
  return (
    <ul className="space-y-3">
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <Row key={item.id} item={item} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </ul>
  );
}
