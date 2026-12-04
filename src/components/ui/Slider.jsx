import { useId } from "react";

export default function Slider({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  format = (v) => v,
}) {
  const id = useId();

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="font-bold">
          {label}
        </label>
        <span className="font-mono text-sm text-accent">{format(value)}</span>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer accent-accent"
      />

      <p className="mt-2 text-sm text-paper/50">{hint}</p>
    </div>
  );
}
