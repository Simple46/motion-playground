// Helpers for links that carry settings in the query string

export function absoluteLink(path, params) {
  const query = params?.toString();
  return `${window.location.origin}${path}${query ? `?${query}` : ""}`;
}

// Copies text, and falls back to a prompt where the clipboard is blocked
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    window.prompt("Copy this link", text);
    return false;
  }
}
