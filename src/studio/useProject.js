import { useCallback, useEffect, useRef, useState } from "react";
import { isProject, makeSection } from "./model";

const KEY = "mp-studio-project";

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    return isProject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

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

  const setBusiness = useCallback(
    (patch) => setProject((p) => ({ ...p, business: { ...p.business, ...patch } })),
    []
  );

  const setLook = useCallback(
    (patch) => setProject((p) => ({ ...p, look: { ...p.look, ...patch } })),
    []
  );

  const setSection = useCallback(
    (id, patch) =>
      setProject((p) => ({
        ...p,
        sections: p.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      })),
    []
  );

  const addSection = useCallback((type) => {
    const section = makeSection(
      type,
      latest.current.sections.map((s) => s.id)
    );
    setProject((p) => ({ ...p, sections: [...p.sections, section] }));
    return section.id;
  }, []);

  const removeSection = useCallback(
    (id) =>
      setProject((p) => ({ ...p, sections: p.sections.filter((s) => s.id !== id) })),
    []
  );

  const reorder = useCallback((sections) => setProject((p) => ({ ...p, sections })), []);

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
    reorder,
  };
}
