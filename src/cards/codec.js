import { deflateSync, inflateSync, strFromU8, strToU8 } from "fflate";

export const LIMITS = { to: 30, from: 30, message: 280 };
export const OCCASION_IDS = ["birthday", "newyear", "eid", "graduation", "thanks"];
export const THEME_IDS = ["gold", "emerald", "rose", "sky", "violet", "coral"];

const VERSION = 1;
const MAX_CODE = 2400; // a longer code cannot be one of our cards

const text = (value, max) =>
  String(value ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);

// Whatever comes in, this returns a safe card. Everything is plain text, never HTML.
export function cleanCard(raw) {
  const card = raw ?? {};

  return {
    occasion: OCCASION_IDS.includes(card.occasion) ? card.occasion : "thanks",
    to: text(card.to, LIMITS.to).replace(/\n/g, " "),
    from: text(card.from, LIMITS.from).replace(/\n/g, " "),
    message: text(card.message, LIMITS.message),
    theme: THEME_IDS.includes(card.theme) ? card.theme : "gold",
    voice: card.voice !== false,
  };
}

function toBase64Url(bytes) {
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code) {
  const binary = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

// a short array, then compressed, so a full card is only a few hundred characters
export function encodeCard(card) {
  const c = cleanCard(card);
  const json = JSON.stringify([
    VERSION,
    c.occasion,
    c.to,
    c.message,
    c.from,
    c.theme,
    c.voice ? 1 : 0,
  ]);
  return toBase64Url(deflateSync(strToU8(json), { level: 9 }));
}

// null when the code is damaged, too long, or not from us
export function decodeCard(code) {
  if (!code || code.length > MAX_CODE) return null;

  try {
    const data = JSON.parse(strFromU8(inflateSync(fromBase64Url(code))));
    if (!Array.isArray(data) || data[0] !== VERSION || !OCCASION_IDS.includes(data[1]))
      return null;

    const [, occasion, to, message, from, theme, voice] = data;
    const card = cleanCard({ occasion, to, message, from, theme, voice: voice !== 0 });
    return card.message ? card : null;
  } catch {
    return null;
  }
}

// the part after # never reaches any server
export const cardLink = (card) => `${window.location.origin}/card#${encodeCard(card)}`;
