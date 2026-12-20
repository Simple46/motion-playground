import { useCallback, useEffect, useState } from "react";

const KEY = "mp-lab-setups";

const isSetup = (s) =>
  s &&
  typeof s.id === "string" &&
  typeof s.experimentId === "string" &&
  typeof s.name === "string" &&
  s.values &&
  typeof s.values === "object";

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(parsed) ? parsed.filter(isSetup) : [];
  } catch {
    return [];
  }
}

export function useSavedSetups() {
  const [setups, setSetups] = useState(read);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(setups));
    } catch {
      /* storage unavailable */
    }
  }, [setups]);

  const add = useCallback((experimentId, name, values) => {
    setSetups((all) => [
      {
        id: crypto.randomUUID(),
        experimentId,
        name: name.trim() || "Untitled setup",
        values,
        createdAt: Date.now(),
      },
      ...all,
    ]);
  }, []);

  const remove = useCallback((id) => {
    setSetups((all) => all.filter((s) => s.id !== id));
  }, []);

  // used by imports: skips setups that are already here
  const merge = useCallback((incoming) => {
    setSetups((all) => {
      const known = new Set(all.map((s) => s.id));
      return [...incoming.filter((s) => !known.has(s.id)), ...all];
    });
  }, []);

  return {
    setups,
    add,
    remove,
    merge,
    forExperiment: (id) => setups.filter((s) => s.experimentId === id),
  };
}
