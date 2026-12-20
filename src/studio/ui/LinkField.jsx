import { useId } from "react";
import { LINK_TYPES, noLink } from "../model";
import { inputClass, TextField } from "./Field";

const selectClass = `${inputClass} bg-ink`;

export default function LinkField({ label, value, onChange, sections }) {
  const id = useId();
  const link = value ?? noLink();
  const type = LINK_TYPES.find((t) => t.id === link.type) ?? LINK_TYPES[0];
  const set = (patch) => onChange({ ...link, ...patch });

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-bold">
        {label}
      </label>

      <select
        id={id}
        value={link.type}
        onChange={(e) => set({ type: e.target.value })}
        className={selectClass}
      >
        {LINK_TYPES.map((t) => (
          <option key={t.id} value={t.id}>
            {t.label}
          </option>
        ))}
      </select>
      <p className="text-xs text-paper/50">{type.text}</p>

      {link.type === "section" && (
        <select
          aria-label="Which section"
          value={link.value}
          onChange={(e) => set({ value: e.target.value })}
          className={selectClass}
        >
          <option value="">Choose a section</option>
          {sections
            .filter((s) => s.visible)
            .map((s) => (
              <option key={s.id} value={s.id}>
                {s.menuLabel || s.id}
              </option>
            ))}
        </select>
      )}

      {link.type === "whatsapp" && (
        <>
          <TextField
            label="Message to send"
            multiline
            rows={2}
            value={link.message}
            onChange={(message) => set({ message })}
            hint="This text is ready to send when WhatsApp opens."
          />
          <TextField
            label="Different number (optional)"
            value={link.value}
            onChange={(value) => set({ value })}
            inputMode="tel"
            hint="Leave empty to use your business WhatsApp number."
          />
        </>
      )}

      {link.type === "phone" && (
        <TextField
          label="Different number (optional)"
          value={link.value}
          onChange={(value) => set({ value })}
          inputMode="tel"
          hint="Leave empty to use your business phone number."
        />
      )}

      {link.type === "email" && (
        <TextField
          label="Different email (optional)"
          value={link.value}
          onChange={(value) => set({ value })}
          type="email"
          hint="Leave empty to use your business email."
        />
      )}

      {link.type === "url" && (
        <TextField
          label="Web address"
          value={link.value}
          onChange={(value) => set({ value })}
          placeholder="instagram.com/yourname"
          hint="You can type it with or without https://."
        />
      )}
    </div>
  );
}
