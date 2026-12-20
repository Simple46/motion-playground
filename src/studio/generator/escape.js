export const esc = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const digits = (value = "") => String(value).replace(/\D/g, "");

export const list = (value) => (Array.isArray(value) ? value : []);

// Nigerian numbers: 0803 123 4567 becomes 2348031234567
export function intl(raw) {
  const d = digits(raw);
  return d.startsWith("0") && d.length === 11 ? `234${d.slice(1)}` : d;
}

// Only web, email and phone links are allowed. Anything else (such as javascript:) is dropped.
export function safeUrl(raw = "") {
  const value = String(raw).trim();
  if (!value) return null;
  if (/^(https?:|mailto:|tel:)/i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return null;
  return `https://${value.replace(/^\/+/, "")}`;
}
