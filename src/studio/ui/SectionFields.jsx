import { Plus, Trash2 } from "lucide-react";
import ToggleRow from "../../components/ui/ToggleRow";
import ImageField from "./ImageField";
import LinkField from "./LinkField";
import { TextField } from "./Field";
import { emptyButton, emptyImage } from "../model";
import IconPicker from "./IconPicker";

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

function ButtonFields({ label, button, onChange, project, page }) {
  const value = button ?? emptyButton();

  return (
    <div className="space-y-3 rounded-2xl border border-paper/10 p-4">
      <p className="label">{label}</p>
      <TextField
        label="Button text"
        value={value.label}
        onChange={(v) => onChange({ ...value, label: v })}
        maxLength={30}
        hint="Leave empty to hide the button."
      />
      <LinkField
        label="Where does it go?"
        value={value.link}
        onChange={(link) => onChange({ ...value, link })}
        project={project}
        page={page}
      />
    </div>
  );
}

const editors = {
  hero: ({ s, set, project, page }) => (
    <>
      <TextField
        label="Small label above the headline (optional)"
        value={s.eyebrow ?? ""}
        onChange={(eyebrow) => set({ eyebrow })}
        maxLength={40}
        hint="For example: Open for orders, or Now booking for March."
      />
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
        project={project}
        page={page}
      />
      <ButtonFields
        label="Second button (optional)"
        button={s.secondary}
        onChange={(secondary) => set({ secondary })}
        project={project}
        page={page}
      />
      <ImageField
        label="Photo (optional)"
        value={s.image}
        onChange={(image) => set({ image })}
        hint="A real photo of your work or place builds more trust than a stock picture."
      />
    </>
  ),

  about: ({ s, set, project, page }) => (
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
      <ButtonFields
        label="Button (optional)"
        button={s.button}
        onChange={(button) => set({ button })}
        project={project}
        page={page}
      />
    </>
  ),

  services: ({ s, set, project, page }) => (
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
        make={() => ({ icon: "", title: "", text: "", price: "" })}
        max={8}
        addLabel="Add another"
        render={(it, update) => (
          <>
            <IconPicker
              label="Icon (optional)"
              value={it.icon ?? ""}
              onChange={(icon) => update({ icon })}
            />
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
      <ButtonFields
        label="Button under the list (optional)"
        button={s.button}
        onChange={(button) => set({ button })}
        project={project}
        page={page}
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

  pricing: ({ s, set, project, page }) => (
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
        make={() => ({
          name: "",
          price: "",
          note: "",
          features: "",
          featured: false,
          button: emptyButton(),
        })}
        max={3}
        addLabel="Add a plan"
        render={(it, update) => (
          <>
            <TextField
              label="Plan name"
              value={it.name}
              onChange={(name) => update({ name })}
              maxLength={30}
            />
            <TextField
              label="Price"
              value={it.price}
              onChange={(price) => update({ price })}
              maxLength={30}
              placeholder="₦25,000"
            />
            <TextField
              label="After the price (optional)"
              value={it.note}
              onChange={(note) => update({ note })}
              maxLength={30}
              placeholder="per month"
            />
            <TextField
              label="What is included"
              multiline
              rows={4}
              value={it.features}
              onChange={(features) => update({ features })}
              hint="Write one thing per line."
            />
            <ToggleRow
              label="Highlight this plan"
              hint="Draws a coloured outline, to point out your best choice."
              value={Boolean(it.featured)}
              onChange={(featured) => update({ featured })}
            />
            <ButtonFields
              label="Button (optional)"
              button={it.button}
              onChange={(button) => update({ button })}
              project={project}
              page={page}
            />
          </>
        )}
      />
    </>
  ),

  faq: ({ s, set }) => (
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
        make={() => ({ question: "", answer: "" })}
        max={8}
        addLabel="Add a question"
        render={(it, update) => (
          <>
            <TextField
              label="Question"
              value={it.question}
              onChange={(question) => update({ question })}
              maxLength={100}
            />
            <TextField
              label="Answer"
              multiline
              rows={3}
              value={it.answer}
              onChange={(answer) => update({ answer })}
              maxLength={400}
            />
          </>
        )}
      />
      <p className="text-xs text-paper/50">
        Good questions to answer: price, delivery, payment, opening hours and how to book.
      </p>
    </>
  ),

  numbers: ({ s, set }) => (
    <>
      <TextField
        label="Title (optional)"
        value={s.title}
        onChange={(title) => set({ title })}
        maxLength={60}
      />
      <ListEditor
        items={s.items}
        onChange={(items) => set({ items })}
        make={() => ({ value: "", label: "" })}
        max={4}
        addLabel="Add a number"
        render={(it, update) => (
          <>
            <TextField
              label="The number"
              value={it.value}
              onChange={(value) => update({ value })}
              maxLength={12}
              placeholder="500+"
              hint="You can add symbols, like 500+ or ₦2m. The digits count up as people scroll."
            />
            <TextField
              label="What it means"
              value={it.label}
              onChange={(label) => update({ label })}
              maxLength={40}
              placeholder="Happy customers"
            />
          </>
        )}
      />
      <p className="text-xs text-paper/50">Only use numbers that are true.</p>
    </>
  ),

  features: ({ s, set }) => (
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
        make={() => ({ icon: "Star", title: "", text: "" })}
        max={6}
        addLabel="Add a point"
        render={(it, update) => (
          <>
            <IconPicker
              label="Icon"
              value={it.icon ?? ""}
              onChange={(icon) => update({ icon })}
            />
            <TextField
              label="Short title"
              value={it.title}
              onChange={(title) => update({ title })}
              maxLength={40}
            />
            <TextField
              label="One sentence"
              multiline
              rows={2}
              value={it.text}
              onChange={(text) => update({ text })}
              maxLength={140}
            />
          </>
        )}
      />
    </>
  ),

  projects: ({ s, set, project, page }) => (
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
        make={() => ({
          title: "",
          text: "",
          tags: "",
          image: emptyImage(),
          button: emptyButton(),
        })}
        max={8}
        addLabel="Add a project"
        render={(it, update) => (
          <>
            <ImageField
              label="Picture"
              value={it.image ?? emptyImage()}
              onChange={(image) => update({ image })}
              hint="A screenshot or photo of the finished work."
            />
            <TextField
              label="Project name"
              value={it.title}
              onChange={(title) => update({ title })}
              maxLength={50}
            />
            <TextField
              label="What you did"
              multiline
              rows={3}
              value={it.text}
              onChange={(text) => update({ text })}
              maxLength={200}
            />
            <TextField
              label="Tags"
              value={it.tags}
              onChange={(tags) => update({ tags })}
              maxLength={60}
              placeholder="Design, Development"
              hint="Separate with commas."
            />
            <ButtonFields
              label="Link (optional)"
              button={it.button}
              onChange={(button) => update({ button })}
              project={project}
              page={page}
            />
          </>
        )}
      />
    </>
  ),
};

export default function SectionFields({ section, project, page, onChange }) {
  const Editor = editors[section.type];
  return (
    <div className="space-y-4">
      {Editor && <Editor s={section} set={onChange} project={project} page={page} />}
    </div>
  );
}
