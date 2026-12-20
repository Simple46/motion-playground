import { useId } from "react";

export const inputClass =
  "w-full rounded-xl border border-paper/15 bg-transparent px-4 py-2.5 text-sm text-paper outline-none transition-colors focus:border-accent";

export function TextField({
  label,
  hint,
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 4,
  maxLength,
  type = "text",
  inputMode,
}) {
  const id = useId();
  const Tag = multiline ? "textarea" : "input";

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">
        {label}
      </label>
      <Tag
        id={id}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={inputClass}
        {...(multiline ? { rows } : { type, inputMode })}
      />
      {hint && <p className="mt-1.5 text-xs text-paper/50">{hint}</p>}
    </div>
  );
}

export function Group({ title, children }) {
  return (
    <section className="space-y-4 rounded-3xl border border-paper/10 bg-paper/[0.02] p-5">
      <p className="label">{title}</p>
      {children}
    </section>
  );
}
