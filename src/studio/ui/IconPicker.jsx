import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Icon from "./Icon";
import { ICON_NAMES } from "../icons";

export default function IconPicker({ label, value, onChange }) {
  const [open, setOpen] = useState(false);

  const pick = (name) => {
    onChange(name);
    setOpen(false);
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-bold">{label}</p>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-paper/15 px-4 py-2.5 text-sm transition-colors hover:border-accent"
      >
        <span className="flex items-center gap-3">
          {value ? (
            <Icon name={value} size={18} className="text-accent" />
          ) : (
            <span className="h-[18px] w-[18px]" />
          )}
          {value || "No icon"}
        </span>
        <ChevronDown size={16} className={open ? "rotate-180" : ""} />
      </button>

      {open && (
        <div className="grid grid-cols-6 gap-1.5 rounded-2xl border border-paper/10 p-2">
          <button
            type="button"
            onClick={() => pick("")}
            className="label col-span-6 rounded-xl border border-paper/10 py-2 transition-colors hover:border-accent hover:text-accent"
          >
            No icon
          </button>
          {ICON_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => pick(name)}
              title={name}
              aria-label={name}
              aria-pressed={value === name}
              className={`grid h-10 place-items-center rounded-xl border transition-colors ${
                value === name
                  ? "border-accent text-accent"
                  : "border-paper/10 text-paper/70 hover:border-accent hover:text-accent"
              }`}
            >
              <Icon name={name} size={18} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
