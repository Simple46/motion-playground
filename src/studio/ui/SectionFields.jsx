import { Plus, Trash2 } from "lucide-react";
import ToggleRow from "../../components/ui/ToggleRow";
import ImageField from "./ImageField";
import LinkField from "./LinkField";
import { TextField } from "./Field";
import { emptyImage } from "../model";

function ListEditor({ items, onChange, make, max, addLabel, render }) {
  const update = (i, patch) =>
    onChange(items.map((it, n) => (n === i ? { ...it, ...patch } : it)));

  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={i} className="space-y-3 rounded-2xl border border-paper/10 p-4">
          {render(it, (patch) => update(i, patch))}
          <button
            type="button"
            onClick={() => onChange(items.filter((_, n) => n !== i))}
            className="label flex items-center gap-2 transition-colors hover:text-accent"
          >
            <Trash2 size={12} /> Remove
          </button>
        </div>
      ))}

      {items.length < max && (
        <button
          type="button"
          onClick={() => onChange([...items, make()])}
          className="label flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
        >
          <Plus size={13} /> {addLabel}
        </button>
      )}
    </div>
  );
}

function ButtonFields({ label, button, onChange, sections }) {
  return (
    <div className="space-y-3 rounded-2xl border border-paper/10 p-4">
      <p className="label">{label}</p>
      <TextField
        label="Button text"
        value={button.label}
        onChange={(v) => onChange({ ...button, label: v })}
        maxLength={30}
      />
      <LinkField
        label="Where does it go?"
        value={button.link}
        onChange={(link) => onChange({ ...button, link })}
        sections={sections}
      />
    </div>
  );
}

const editors = {
  hero: ({ s, set, project }) => (
    <>
      <TextField
        label="Headline"
        value={s.headline}
        onChange={(headline) => set({ headline })}
        maxLength={80}
        hint="Your main promise, in a few words."
      />
      <TextField
        label="Short description"
        multiline
        rows={3}
        value={s.subheadline}
        onChange={(subheadline) => set({ subheadline })}
        maxLength={220}
      />
      <ButtonFields
        label="Main button"
        button={s.primary}
        onChange={(primary) => set({ primary })}
        sections={project.sections}
      />
      <ButtonFields
        label="Second button (optional)"
        button={s.secondary}
        onChange={(secondary) => set({ secondary })}
        sections={project.sections}
      />
      <ImageField
        label="Photo (optional)"
        value={s.image}
        onChange={(image) => set({ image })}
        hint="A real photo of your work or place builds more trust than a stock picture."
      />
    </>
  ),

  about: ({ s, set }) => (
    <>
      <TextField
        label="Title"
        value={s.title}
        onChange={(title) => set({ title })}
        maxLength={60}
      />
      <TextField
        label="Your story"
        multiline
        rows={6}
        value={s.text}
        onChange={(text) => set({ text })}
        hint="Leave an empty line to start a new paragraph."
      />
      {[0, 1, 2].map((i) => (
        <TextField
          key={i}
          label={`Highlight ${i + 1}`}
          value={s.points[i] ?? ""}
          onChange={(v) =>
            set({
              points: Object.assign([...s.points, "", "", ""].slice(0, 3), { [i]: v }),
            })
          }
          maxLength={60}
          hint={i === 0 ? "Short reasons to choose you. Leave empty to skip." : undefined}
        />
      ))}
      <ImageField
        label="Photo (optional)"
        value={s.image}
        onChange={(image) => set({ image })}
      />
    </>
  ),

  services: ({ s, set }) => (
    <>
      <TextField
        label="Title"
        value={s.title}
        onChange={(title) => set({ title })}
        maxLength={60}
      />
      <TextField
        label="Short introduction (optional)"
        multiline
        rows={2}
        value={s.intro}
        onChange={(intro) => set({ intro })}
        maxLength={160}
      />
      <ListEditor
        items={s.items}
        onChange={(items) => set({ items })}
        make={() => ({ title: "", text: "", price: "" })}
        max={8}
        addLabel="Add another"
        render={(it, update) => (
          <>
            <TextField
              label="Name"
              value={it.title}
              onChange={(title) => update({ title })}
              maxLength={50}
            />
            <TextField
              label="Description"
              multiline
              rows={2}
              value={it.text}
              onChange={(text) => update({ text })}
              maxLength={140}
            />
            <TextField
              label="Price (optional)"
              value={it.price}
              onChange={(price) => update({ price })}
              maxLength={30}
              placeholder="₦5,000"
            />
          </>
        )}
      />
    </>
  ),

  gallery: ({ s, set }) => (
    <>
      <TextField
        label="Title"
        value={s.title}
        onChange={(title) => set({ title })}
        maxLength={60}
      />
      <ListEditor
        items={s.images}
        onChange={(images) => set({ images })}
        make={emptyImage}
        max={8}
        addLabel="Add a photo"
        render={(image, update) => (
          <ImageField label="Photo" value={image} onChange={(next) => update(next)} />
        )}
      />
      <p className="text-xs text-paper/50">
        A gallery with no photos is hidden automatically.
      </p>
    </>
  ),

  testimonials: ({ s, set }) => (
    <>
      <TextField
        label="Title"
        value={s.title}
        onChange={(title) => set({ title })}
        maxLength={60}
      />
      <ListEditor
        items={s.items}
        onChange={(items) => set({ items })}
        make={() => ({ quote: "", name: "", role: "" })}
        max={4}
        addLabel="Add a testimonial"
        render={(it, update) => (
          <>
            <TextField
              label="What they said"
              multiline
              rows={3}
              value={it.quote}
              onChange={(quote) => update({ quote })}
              maxLength={200}
            />
            <TextField
              label="Name"
              value={it.name}
              onChange={(name) => update({ name })}
              maxLength={40}
            />
            <TextField
              label="Who they are (optional)"
              value={it.role}
              onChange={(role) => update({ role })}
              maxLength={40}
            />
          </>
        )}
      />
      <p className="text-xs text-paper/50">
        Only use real comments, and ask your customer first.
      </p>
    </>
  ),

  contact: ({ s, set, project }) => {
    const b = project.business;
    const options = [
      [
        "showWhatsapp",
        "WhatsApp button",
        Boolean(b.whatsapp.trim()),
        "your WhatsApp number",
      ],
      [
        "showCall",
        "Call button",
        Boolean((b.phone || b.whatsapp).trim()),
        "a phone number",
      ],
      ["showEmail", "Email button", Boolean(b.email.trim()), "your email"],
      [
        "showDirections",
        "Directions button",
        Boolean(b.mapLink.trim()),
        "a Google Maps link",
      ],
    ];

    return (
      <>
        <TextField
          label="Title"
          value={s.title}
          onChange={(title) => set({ title })}
          maxLength={60}
        />
        <TextField
          label="Message"
          multiline
          rows={2}
          value={s.text}
          onChange={(text) => set({ text })}
          maxLength={160}
        />
        {options.map(([key, label, available, needs]) => (
          <ToggleRow
            key={key}
            label={label}
            value={s[key]}
            onChange={(v) => set({ [key]: v })}
            hint={
              available ? undefined : `Hidden for now. Add ${needs} in the Business step.`
            }
          />
        ))}
      </>
    );
  },
};

export default function SectionFields({ section, project, onChange }) {
  const Editor = editors[section.type];

  return (
    <div className="space-y-4">
      {Editor && <Editor s={section} set={onChange} project={project} />}

      <div className="space-y-4 rounded-2xl border border-paper/10 p-4">
        <p className="label">In the menu</p>
        <ToggleRow
          label="Show in the top menu"
          hint="Visitors can jump straight to this section."
          value={section.menu}
          onChange={(menu) => onChange({ menu })}
        />
        {section.menu && (
          <TextField
            label="Menu label"
            value={section.menuLabel}
            onChange={(menuLabel) => onChange({ menuLabel })}
            maxLength={20}
          />
        )}
      </div>
    </div>
  );
}
