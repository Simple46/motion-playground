import { useState } from "react";
import { Reorder, useDragControls } from "motion/react";
import { Eye, EyeOff, GripVertical, Plus, Trash2 } from "lucide-react";
import Coach from "./Coach";
import SectionFields from "./SectionFields";
import { SECTION_TYPES } from "../model";

function SectionRow({ section, selected, onSelect, onToggle, onRemove }) {
  const controls = useDragControls();
  const title = section.title || section.headline || SECTION_TYPES[section.type].label;

  return (
    <Reorder.Item
      value={section}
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
        <span
          className={`block truncate text-sm font-bold ${section.visible ? "" : "opacity-50"}`}
        >
          {title}
        </span>
        <span className="label">{SECTION_TYPES[section.type].label}</span>
      </button>

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={section.visible}
        aria-label={section.visible ? "Hide this section" : "Show this section"}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-paper/60 transition-colors hover:text-accent"
      >
        {section.visible ? <Eye size={16} /> : <EyeOff size={16} />}
      </button>
      <button
        type="button"
        onClick={onRemove}
        aria-label="Delete this section"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-paper/60 transition-colors hover:text-accent"
      >
        <Trash2 size={15} />
      </button>
    </Reorder.Item>
  );
}

export default function StepSections({ studio }) {
  const { project, addSection, removeSection, setSection, reorder } = studio;
  const [selected, setSelected] = useState(project.sections[0]?.id ?? null);
  const current = project.sections.find((s) => s.id === selected);

  const add = (type) => setSelected(addSection(type));
  const remove = (id) => {
    removeSection(id);
    if (selected === id) setSelected(null);
  };

  return (
    <div className="space-y-5">
      <Coach title="Build your page, one section at a time">
        <p>
          Your page is a stack of sections. Drag the handle to change the order, tap the
          eye to hide one, and tap a section's name to edit it.
        </p>
        <p>Keep it short. Visitors on phones rarely scroll past five or six sections.</p>
      </Coach>

      <Reorder.Group
        axis="y"
        values={project.sections}
        onReorder={reorder}
        className="space-y-2"
      >
        {project.sections.map((section) => (
          <SectionRow
            key={section.id}
            section={section}
            selected={section.id === selected}
            onSelect={() => setSelected(section.id)}
            onToggle={() => setSection(section.id, { visible: !section.visible })}
            onRemove={() => remove(section.id)}
          />
        ))}
      </Reorder.Group>

      <div>
        <p className="label mb-3">Add a section</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {Object.entries(SECTION_TYPES).map(([type, info]) => (
            <button
              key={type}
              type="button"
              onClick={() => add(type)}
              className="rounded-2xl border border-paper/10 p-3 text-left transition-colors hover:border-accent"
            >
              <span className="flex items-center gap-2 text-sm font-bold">
                <Plus size={14} className="text-accent" /> {info.label}
              </span>
              <span className="mt-1 block text-xs text-paper/50">{info.text}</span>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <section className="space-y-4 rounded-3xl border border-accent/30 p-5">
          <p className="label text-accent">
            Editing: {SECTION_TYPES[current.type].label}
          </p>
          <SectionFields
            key={current.id}
            section={current}
            project={project}
            onChange={(patch) => setSection(current.id, patch)}
          />
        </section>
      )}
    </div>
  );
}
