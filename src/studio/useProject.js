import { useCallback, useEffect, useRef, useState } from "react";
import { isProject, makeNavItem, makePage, makeSection, migrate } from "./model";

const KEY = "mp-studio-project";

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    return isProject(parsed) ? migrate(parsed) : null;
  } catch {
    return null;
  }
}

const patchPage = (project, pageId, change) => ({
  ...project,
  pages: project.pages.map((page) => (page.id === pageId ? change(page) : page)),
});

// The whole site lives in this browser. Updates are shallow, so typing never copies photos.
export function useProject() {
  const [project, setProject] = useState(read);
  const [saveError, setSaveError] = useState(false);
  const latest = useRef(project);

  useEffect(() => {
    latest.current = project;
  });

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        if (project) localStorage.setItem(KEY, JSON.stringify(project));
        else localStorage.removeItem(KEY);
        setSaveError(false);
      } catch {
        setSaveError(true); // the browser's storage is full
      }
    }, 400);
    return () => clearTimeout(id);
  }, [project]);

  /* business and look */
  const setBusiness = useCallback(
    (patch) => setProject((p) => ({ ...p, business: { ...p.business, ...patch } })),
    []
  );
  const setLook = useCallback(
    (patch) => setProject((p) => ({ ...p, look: { ...p.look, ...patch } })),
    []
  );

  /* sections, always inside one page */
  const setSection = useCallback(
    (pageId, id, patch) =>
      setProject((p) =>
        patchPage(p, pageId, (page) => ({
          ...page,
          sections: page.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
        }))
      ),
    []
  );

  const addSection = useCallback((pageId, type) => {
    const page = latest.current.pages.find((pg) => pg.id === pageId);
    const section = makeSection(
      type,
      page.sections.map((s) => s.id)
    );
    setProject((p) =>
      patchPage(p, pageId, (pg) => ({ ...pg, sections: [...pg.sections, section] }))
    );
    return section.id;
  }, []);

  const removeSection = useCallback(
    (pageId, id) =>
      setProject((p) =>
        patchPage(p, pageId, (page) => ({
          ...page,
          sections: page.sections.filter((s) => s.id !== id),
        }))
      ),
    []
  );

  const reorderSections = useCallback(
    (pageId, sections) =>
      setProject((p) => patchPage(p, pageId, (page) => ({ ...page, sections }))),
    []
  );

  /* pages */
  const setPage = useCallback(
    (pageId, patch) =>
      setProject((p) => patchPage(p, pageId, (page) => ({ ...page, ...patch }))),
    []
  );

  // a new page also gets a menu link, which you can remove
  const addPage = useCallback((kind) => {
    const page = makePage(
      kind,
      latest.current.pages.map((p) => p.id)
    );
    setProject((p) => ({
      ...p,
      pages: [...p.pages, page],
      nav: [
        ...p.nav,
        makeNavItem(page.title, {
          type: "page",
          value: page.id,
          message: "",
          section: "",
        }),
      ],
    }));
    return page.id;
  }, []);

  // the last page cannot be removed. Menu links to a removed page go with it.
  const removePage = useCallback((pageId) => {
    setProject((p) => {
      if (p.pages.length <= 1) return p;
      return {
        ...p,
        pages: p.pages.filter((page) => page.id !== pageId),
        nav: p.nav.filter(
          (item) => !(item.link?.type === "page" && item.link.value === pageId)
        ),
      };
    });
  }, []);

  const reorderPages = useCallback((pages) => setProject((p) => ({ ...p, pages })), []);

  /* menu */
  const setNav = useCallback((nav) => setProject((p) => ({ ...p, nav })), []);

  return {
    project,
    saveError,
    start: setProject,
    clear: () => setProject(null),
    setBusiness,
    setLook,
    setSection,
    addSection,
    removeSection,
    reorderSections,
    setPage,
    addPage,
    removePage,
    reorderPages,
    setNav,
  };
}
