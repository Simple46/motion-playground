import { strToU8, zipSync } from "fflate";

function dataUrlToBytes(dataUrl) {
  const binary = atob(dataUrl.split(",")[1] ?? "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function createZip(site) {
  const entries = {};

  Object.entries(site.files).forEach(([path, text]) => {
    entries[path] = strToU8(text);
  });
  site.assets.forEach((dataUrl, path) => {
    entries[path] = dataUrlToBytes(dataUrl);
  });

  return zipSync(entries, { level: 6 });
}

export function downloadFile(data, filename, type) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
