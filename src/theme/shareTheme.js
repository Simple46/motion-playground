import { motionPresets } from "./presets";

const HEX = /^[0-9a-f]{6}$/i;
const FONT = /^[A-Za-z0-9 ]{1,40}$/;

export function themeToParams({ colors, font, motionId }) {
  const params = new URLSearchParams();

  params.set("ink", colors.ink.replace("#", ""));
  params.set("paper", colors.paper.replace("#", ""));
  params.set("accent", colors.accent.replace("#", ""));
  params.set("hf", font.heading);
  params.set("bf", font.body);
  params.set("m", motionId);

  return params;
}

// Returns what a link carries, or null if there is nothing usable in it
export function parseThemeParams(params) {
  const [ink, paper, accent] = ["ink", "paper", "accent"].map((k) => params.get(k));
  const colors = [ink, paper, accent].every((c) => c && HEX.test(c))
    ? { ink: `#${ink}`, paper: `#${paper}`, accent: `#${accent}` }
    : null;

  const heading = params.get("hf");
  const body = params.get("bf") || heading;
  const font =
    heading && FONT.test(heading) && FONT.test(body) ? { heading, body } : null;

  const m = params.get("m");
  const motionId = motionPresets.some((p) => p.id === m) ? m : null;

  if (!colors && !font && !motionId) return null;
  return { colors, font, motionId };
}
