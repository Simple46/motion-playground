import { ArrowDown, ArrowUp } from "lucide-react";

// A keyboard and touch friendly alternative to dragging
export default function MoveButtons({ index, count, onMove }) {
  const base =
    "grid h-9 w-9 place-items-center rounded-full border border-paper/15 transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30";

  return (
    <div className="flex gap-1.5" role="group" aria-label="Move">
      <button
        type="button"
        onClick={() => onMove(-1)}
        disabled={index <= 0}
        aria-label="Move up"
        className={base}
      >
        <ArrowUp size={14} />
      </button>
      <button
        type="button"
        onClick={() => onMove(1)}
        disabled={index >= count - 1}
        aria-label="Move down"
        className={base}
      >
        <ArrowDown size={14} />
      </button>
    </div>
  );
}
