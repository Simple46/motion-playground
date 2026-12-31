// Photos live in IndexedDB, which holds far more than localStorage.
// A project only stores a reference like "idb:img-abc", and the photo itself is kept in memory while you work.

const DB_NAME = "mp-studio";
const STORE = "images";
const MIN_AGE_MS = 60_000; // new photos are never cleaned up in their first minute

const memory = new Map(); // id -> data URL

function open() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export const idOf = (src) =>
  typeof src === "string" && src.startsWith("idb:") ? src.slice(4) : null;

// Gives the real picture for a reference, or the value itself when it is already a data URL
export function resolveImage(src = "") {
  const id = idOf(src);
  return id ? (memory.get(id) ?? "") : src;
}

export async function saveImage(dataUrl) {
  const id = `img-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const db = await open();

  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(dataUrl, id);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  db.close();

  memory.set(id, dataUrl);
  return `idb:${id}`;
}

export async function loadImages(ids) {
  const missing = ids.filter((id) => !memory.has(id));
  if (missing.length === 0) return;

  const db = await open();
  await Promise.all(
    missing.map(
      (id) =>
        new Promise((resolve) => {
          const request = db.transaction(STORE).objectStore(STORE).get(id);
          request.onsuccess = () => {
            if (request.result) memory.set(id, request.result);
            resolve();
          };
          request.onerror = () => resolve();
        })
    )
  );
  db.close();
}

// Deletes photos that no site uses any more
export async function pruneImages(keepIds) {
  const keep = new Set(keepIds);
  const db = await open();

  await new Promise((resolve) => {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const request = store.getAllKeys();

    request.onsuccess = () => {
      request.result.forEach((key) => {
        const born = parseInt(String(key).split("-")[1], 36);
        const old = Number.isFinite(born) && Date.now() - born > MIN_AGE_MS;

        if (old && !keep.has(key)) {
          store.delete(key);
          memory.delete(key);
        }
      });
    };

    tx.oncomplete = resolve;
    tx.onerror = resolve;
  });
  db.close();
}
