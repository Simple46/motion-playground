import { Reorder, useDragControls } from "motion/react";
import { GripVertical, Trash2 } from "lucide-react";

// A row you can drag by its handle and select by tapping its name
export default function DragRow({
  value,
  selected,
  title,
  badge,
  onSelect,
  onRemove,
  removable = true,
}) {
  const controls = useDragControls();

  return (
    <Reorder.Item
      value={value}
      dragListener={false}
      dragControls={controls}
      className={`flex items-center gap-1 rounded-2xl border bg-ink p-1.5 ${
        selected ? "border-accent" : "border-paper/10"
      }`}
    >
      <button
        type="button"
        onPointerDown={(e) => controls.start(e)}
        aria-label="Drag to reorder"
        className="grid h-10 w-9 shrink-0 cursor-grab touch-none place-items-center text-paper/50 active:cursor-grabbing"
      >
        <GripVertical size={16} />
      </button>

      <button
        type="button"
        onClick={onSelect}
        className="min-w-0 flex-1 px-1 py-1 text-left"
      >
        <span className="block truncate text-sm font-bold">{title}</span>
        {badge && <span className="label">{badge}</span>}
      </button>

      {removable && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Delete"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-paper/60 transition-colors hover:text-accent"
        >
          <Trash2 size={15} />
        </button>
      )}
    </Reorder.Item>
  );
}
