// Resizes and compresses an uploaded photo, so pages stay light on mobile data
export async function compressImage(
  file,
  { maxSize = 1200, quality = 0.82, keepAlpha = false } = {}
) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();

  const webp = canvas.toDataURL("image/webp", quality);
  if (webp.startsWith("data:image/webp")) return webp;

  // very old browsers cannot write WebP
  return keepAlpha
    ? canvas.toDataURL("image/png")
    : canvas.toDataURL("image/jpeg", quality);
}

export const imageBytes = (dataUrl = "") =>
  Math.round(((dataUrl.length - dataUrl.indexOf(",") - 1) * 3) / 4);
