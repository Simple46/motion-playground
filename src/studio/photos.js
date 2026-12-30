import { idOf, resolveImage, saveImage } from "./imageStore";

export function collectImages(project) {
  const images = [project.business.logo];

  project.pages.forEach((page) =>
    page.sections.forEach((s) => {
      if (s.image) images.push(s.image);
      if (Array.isArray(s.images)) images.push(...s.images);
      if (Array.isArray(s.items))
        s.items.forEach((it) => it.image && images.push(it.image));
    })
  );

  return images.filter((i) => i && i.src);
}

export const photoIds = (project) =>
  collectImages(project)
    .map((i) => idOf(i.src))
    .filter(Boolean);

// Rebuilds the project with every photo passed through `change`
export async function mapImages(project, change) {
  const pages = [];

  for (const page of project.pages) {
    const sections = [];

    for (const s of page.sections) {
      const next = { ...s };
      if (s.image) next.image = await change(s.image);
      if (Array.isArray(s.images)) next.images = await Promise.all(s.images.map(change));
      if (Array.isArray(s.items)) {
        next.items = await Promise.all(
          s.items.map(async (it) =>
            it.image ? { ...it, image: await change(it.image) } : it
          )
        );
      }
      sections.push(next);
    }

    pages.push({ ...page, sections });
  }

  return {
    ...project,
    business: { ...project.business, logo: await change(project.business.logo) },
    pages,
  };
}

// Older sites kept photos inside the project. This moves them to the photo store.
export const moveImagesToStore = (project) =>
  mapImages(project, async (image) => {
    if (!image.src?.startsWith("data:")) return image;
    try {
      return { ...image, src: await saveImage(image.src) };
    } catch {
      return image; // the browser blocks IndexedDB (some private windows), so keep the photo inline
    }
  });

// Puts the real pictures back into the project, for backups
export const embedImages = (project) =>
  mapImages(project, async (image) => ({ ...image, src: resolveImage(image.src) }));
