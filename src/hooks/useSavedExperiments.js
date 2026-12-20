import { useCallback, useEffect, useState } from "react";

const KEY = "mp-lab-saved";

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useSavedExperiments() {
  const [saved, setSaved] = useState(read);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {
      /* storage unavailable */
    }
  }, [saved]);

  const toggle = useCallback((id) => {
    setSaved((all) => (all.includes(id) ? all.filter((x) => x !== id) : [...all, id]));
  }, []);

  const merge = useCallback((ids) => {
    setSaved((all) => [...new Set([...all, ...ids])]);
  }, []);

  return { saved, toggle, merge, isSaved: (id) => saved.includes(id) };
}
