import { useState } from "react";
import { Reorder } from "motion/react";
import { Plus } from "lucide-react";
import ToggleRow from "../../components/ui/ToggleRow";
import Coach from "./Coach";
import DragRow from "./DragRow";
import LinkField from "./LinkField";
import SiteMap from "./SiteMap";
import { Group, TextField } from "./Field";
import { makeNavItem, PAGE_KINDS, pageLink, pageSlugs, moveItem } from "../model";
import MoveButtons from "./MoveButtons";

// a menu cannot point to "a section on this page", because it appears on every page
const MENU_TYPES = ["page", "whatsapp", "phone", "email", "url"];

export default function StepPages({ studio, page, setPageId }) {
  const { project, setPage, addPage, removePage, reorderPages, setNav, setBusiness } =
    studio;
  const [navSelected, setNavSelected] = useState(project.nav[0]?.id ?? null);

  const slugs = pageSlugs(project.pages);
  const navItem = project.nav.find((n) => n.id === navSelected);

  const updateNav = (id, patch) =>
    setNav(project.nav.map((n) => (n.id === id ? { ...n, ...patch } : n)));

  const addNav = () => {
    const item = makeNavItem("New link", pageLink(project.pages[0].id));
    setNav([...project.nav, item]);
    setNavSelected(item.id);
  };

  const removeNav = (id) => {
    setNav(project.nav.filter((n) => n.id !== id));
    if (navSelected === id) setNavSelected(null);
  };

  const add = (kind) => setPageId(addPage(kind));

  const remove = (id) => {
    if (project.pages.length <= 1) return;
    if (window.confirm("Delete this page and everything on it?")) removePage(id);
  };

  return (
    <div className="space-y-5">
      <Coach title="Pages and how visitors move around">
        <p>
          A page is one screen of your website, like Home, Menu or Contact. The first page
          is your homepage, and the others get their own address from their title (for
          example menu.html).
        </p>
        <p>
          The menu is the row of links at the top. Visitors can also move around using
          buttons inside your sections. The map at the bottom shows you exactly how.
        </p>
      </Coach>

      <Group title="Your pages">
        <Reorder.Group
          axis="y"
          values={project.pages}
          onReorder={reorderPages}
          className="space-y-2"
        >
          {project.pages.map((p, i) => (
            <DragRow
              key={p.id}
              value={p}
              selected={p.id === page.id}
              title={p.title}
              badge={i === 0 ? "Home page" : `${slugs.get(p.id)}.html`}
              onSelect={() => setPageId(p.id)}
              onRemove={() => remove(p.id)}
              removable={project.pages.length > 1}
            />
          ))}
        </Reorder.Group>
        <p className="text-xs text-paper/50">
          Drag to reorder. Whichever page is first becomes the homepage.
        </p>

        <div>
          <p className="label mb-3">Add a page</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PAGE_KINDS.map((kind) => (
              <button
                key={kind.id}
                type="button"
                onClick={() => add(kind)}
                className="rounded-2xl border border-paper/10 p-3 text-left transition-colors hover:border-accent"
              >
                <span className="flex items-center gap-2 text-sm font-bold">
                  <Plus size={14} className="text-accent" />{" "}
                  {kind.id === "empty" ? "Empty page" : `${kind.title} page`}
                </span>
                <span className="mt-1 block text-xs text-paper/50">{kind.text}</span>
              </button>
            ))}
          </div>
        </div>
      </Group>

      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-paper/50">Position in your site</p>
        <MoveButtons
          index={project.pages.indexOf(page)}
          count={project.pages.length}
          onMove={(delta) =>
            reorderPages(moveItem(project.pages, project.pages.indexOf(page), delta))
          }
        />
      </div>
      <Group title={`About the "${page.title}" page`}>
        <TextField
          label="Page title"
          value={page.title}
          onChange={(title) => setPage(page.id, { title })}
          maxLength={30}
          hint={
            project.pages[0].id === page.id
              ? "This is your homepage, so its file is index.html."
              : `Its file will be called ${slugs.get(page.id)}.html.`
          }
        />
        <TextField
          label="Short description for Google"
          multiline
          rows={2}
          value={page.description}
          onChange={(description) => setPage(page.id, { description })}
          maxLength={160}
          hint="One or two sentences. This is the grey text under your link in Google search results."
        />
      </Group>

      <Group title="Your menu">
        <p className="text-xs text-paper/50">
          These links appear at the top of every page. Drag to reorder.
        </p>

        <Reorder.Group
          axis="y"
          values={project.nav}
          onReorder={setNav}
          className="space-y-2"
        >
          {project.nav.map((item) => (
            <DragRow
              key={item.id}
              value={item}
              selected={item.id === navSelected}
              title={item.label || "Untitled link"}
              onSelect={() => setNavSelected(item.id)}
              onRemove={() => removeNav(item.id)}
            />
          ))}
        </Reorder.Group>

        <button
          type="button"
          onClick={addNav}
          className="label flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
        >
          <Plus size={13} /> Add a menu link
        </button>

        {navItem && (
          <div className="space-y-4 rounded-2xl border border-accent/30 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-paper/50">Position in the menu</p>
              <MoveButtons
                index={project.nav.findIndex((n) => n.id === navItem.id)}
                count={project.nav.length}
                onMove={(delta) =>
                  setNav(
                    moveItem(
                      project.nav,
                      project.nav.findIndex((n) => n.id === navItem.id),
                      delta
                    )
                  )
                }
              />
            </div>
            <TextField
              label="Link text"
              value={navItem.label}
              onChange={(label) => updateNav(navItem.id, { label })}
              maxLength={20}
              hint="Keep it short, one or two words."
            />
            <LinkField
              key={navItem.id}
              label="Where does it go?"
              value={navItem.link}
              onChange={(link) => updateNav(navItem.id, { link })}
              project={project}
              page={page}
              allow={MENU_TYPES}
            />
          </div>
        )}

        <ToggleRow
          label="WhatsApp button in the top bar"
          hint="A green button next to your menu that opens a WhatsApp chat."
          value={project.business.headerCta !== false}
          onChange={(headerCta) => setBusiness({ headerCta })}
        />
      </Group>

      <Group title="Site map">
        <p className="text-xs text-paper/50">
          How a visitor can get from one place to another. Fix anything shown in red.
        </p>
        <SiteMap project={project} />
      </Group>
    </div>
  );
}
