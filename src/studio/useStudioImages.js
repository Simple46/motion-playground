import { useEffect, useRef, useState } from "react";
import { loadImages, pruneImages } from "./imageStore";
import { collectImages, moveImagesToStore, photoIds } from "./photos";

// Gets the photos ready before the builder opens, upgrades older sites, and tidies up unused photos
export function useStudioImages(studio) {
  const { project, start } = studio;
  const [ready, setReady] = useState(false);
  const checked = useRef(false);

  useEffect(() => {
    if (checked.current || !project) return;
    checked.current = true;

    (async () => {
      const older = collectImages(project).some((i) => i.src.startsWith("data:"));
      const current = older ? await moveImagesToStore(project) : project;

      await loadImages(photoIds(current));
      if (older) start(current);
      setReady(true);
    })();
  }, [project, start]);

  useEffect(() => {
    if (!ready) return undefined;

    const keep = project ? photoIds(project) : [];
    const id = setTimeout(() => pruneImages(keep), 5000);
    return () => clearTimeout(id);
  }, [ready, project]);

  return ready;
}
