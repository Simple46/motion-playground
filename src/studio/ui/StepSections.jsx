import { useState } from "react";
import { Reorder, useDragControls } from "motion/react";
import { Eye, EyeOff, GripVertical, Plus, Trash2 } from "lucide-react";
import Coach from "./Coach";
import SectionFields from "./SectionFields";
import { moveItem, SECTION_TYPES, sectionTitle } from "../model";
import MoveButtons from "./MoveButtons";

function SectionRow({ section, selected, onSelect, onToggle, onRemove }) {
  const controls = useDragControls();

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
          {sectionTitle(section)}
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

// kept separate and keyed by page, so the selection resets when you switch pages
function SectionsEditor({ studio, page }) {
  const { project, addSection, removeSection, setSection, reorderSections } = studio;
  const [selected, setSelected] = useState(page.sections[0]?.id ?? null);
  const current = page.sections.find((s) => s.id === selected);

  const add = (type) => setSelected(addSection(page.id, type));
  const remove = (id) => {
    removeSection(page.id, id);
    if (selected === id) setSelected(null);
  };

  return (
    <>
      {page.sections.length === 0 && (
        <p className="text-sm text-paper/60">This page is empty. Add a section below.</p>
      )}

      <Reorder.Group
        axis="y"
        values={page.sections}
        onReorder={(sections) => reorderSections(page.id, sections)}
        className="space-y-2"
      >
        {page.sections.map((section) => (
          <SectionRow
            key={section.id}
            section={section}
            selected={section.id === selected}
            onSelect={() => setSelected(section.id)}
            onToggle={() =>
              setSection(page.id, section.id, { visible: !section.visible })
            }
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
          <div className="flex items-center justify-between gap-2">
            <p className="label text-accent">
              Editing: {SECTION_TYPES[current.type].label}
            </p>
            <MoveButtons
              index={page.sections.indexOf(current)}
              count={page.sections.length}
              onMove={(delta) =>
                reorderSections(
                  page.id,
                  moveItem(page.sections, page.sections.indexOf(current), delta)
                )
              }
            />
          </div>
          <SectionFields
            key={current.id}
            section={current}
            project={project}
            page={page}
            onChange={(patch) => setSection(page.id, current.id, patch)}
          />
        </section>
      )}
    </>
  );
}

export default function StepSections({ studio, page, setPageId }) {
  const { project } = studio;

  return (
    <div className="space-y-5">
      <Coach title="Build each page, one section at a time">
        <p>
          Pick a page, then add sections to it. Drag the handle to change the order, tap
          the eye to hide one, and tap a section's name to edit it.
        </p>
        <p>The top menu and the pages themselves are managed in the Pages step.</p>
      </Coach>

      <div>
        <p className="label mb-3">Page you are editing</p>
        <div className="flex flex-wrap gap-2">
          {project.pages.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPageId(p.id)}
              aria-pressed={p.id === page.id}
              className={`label rounded-full border px-4 py-2 transition-colors ${
                p.id === page.id
                  ? "border-accent bg-accent !text-ink"
                  : "border-paper/15 hover:border-accent hover:text-accent"
              }`}
            >
              {p.title}
              {i === 0 ? " (home)" : ""}
            </button>
          ))}
        </div>
      </div>

      <SectionsEditor key={page.id} studio={studio} page={page} />
    </div>
  );
}
