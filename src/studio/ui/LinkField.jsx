import { useId } from "react";
import { LINK_TYPES, noLink, sectionTitle } from "../model";
import { inputClass, TextField } from "./Field";

const selectClass = `${inputClass} bg-ink`;

// `allow` limits the choices (the menu cannot use "a section on this page")
export default function LinkField({ label, value, onChange, project, page, allow }) {
  const id = useId();
  const link = { ...noLink(), ...(value ?? {}) };

  const types = LINK_TYPES.filter(
    (t) => !allow || allow.includes(t.id) || t.id === link.type
  );
  const type = LINK_TYPES.find((t) => t.id === link.type) ?? LINK_TYPES[0];
  const target = project.pages.find((p) => p.id === link.value);

  const set = (patch) => onChange({ ...link, ...patch });

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-bold">
        {label}
      </label>

      <select
        id={id}
        value={link.type}
        onChange={(e) => set({ type: e.target.value, value: "", section: "" })}
        className={selectClass}
      >
        {types.map((t) => (
          <option key={t.id} value={t.id}>
            {t.label}
          </option>
        ))}
      </select>
      <p className="text-xs text-paper/50">{type.text}</p>

      {link.type === "page" && (
        <>
          <select
            aria-label="Which page"
            value={link.value}
            onChange={(e) => set({ value: e.target.value, section: "" })}
            className={selectClass}
          >
            <option value="">Choose a page</option>
            {project.pages.map((p, i) => (
              <option key={p.id} value={p.id}>
                {p.title}
                {i === 0 ? " (home)" : ""}
              </option>
            ))}
          </select>

          {target && target.sections.some((s) => s.visible) && (
            <select
              aria-label="Which part of the page"
              value={link.section}
              onChange={(e) => set({ section: e.target.value })}
              className={selectClass}
            >
              <option value="">The top of the page</option>
              {target.sections
                .filter((s) => s.visible)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {sectionTitle(s)}
                  </option>
                ))}
            </select>
          )}
        </>
      )}

      {link.type === "section" && (
        <select
          aria-label="Which section"
          value={link.value}
          onChange={(e) => set({ value: e.target.value })}
          className={selectClass}
        >
          <option value="">Choose a section</option>
          {(page?.sections ?? [])
            .filter((s) => s.visible)
            .map((s) => (
              <option key={s.id} value={s.id}>
                {sectionTitle(s)}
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
            onChange={(v) => set({ value: v })}
            inputMode="tel"
            hint="Leave empty to use your business WhatsApp number."
          />
        </>
      )}

      {link.type === "phone" && (
        <TextField
          label="Different number (optional)"
          value={link.value}
          onChange={(v) => set({ value: v })}
          inputMode="tel"
          hint="Leave empty to use your business phone number."
        />
      )}

      {link.type === "email" && (
        <TextField
          label="Different email (optional)"
          value={link.value}
          onChange={(v) => set({ value: v })}
          type="email"
          hint="Leave empty to use your business email."
        />
      )}

      {link.type === "url" && (
        <TextField
          label="Web address"
          value={link.value}
          onChange={(v) => set({ value: v })}
          placeholder="instagram.com/yourname"
          hint="You can type it with or without https://."
        />
      )}
    </div>
  );
}
