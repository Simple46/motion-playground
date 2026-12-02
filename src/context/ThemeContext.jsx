/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  palettes as basePalettes,
  fontPairs as baseFonts,
  motionPresets,
} from "../theme/presets";

const KEY = "mp-theme-v1";
const DEFAULTS = {
  paletteId: "midnight-lime",
  fontId: "grotesk",
  motionId: "smooth",
  customPalettes: [],
  customFonts: [],
};

/* ---------- Google Fonts loader ---------- */
const loaded = new Set();

function addLink(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.onload = () => resolve(link);
    link.onerror = () => {
      link.remove();
      reject(new Error("font failed"));
    };
    document.head.appendChild(link);
  });
}

export async function ensureFont(name) {
  if (!name || loaded.has(name)) return;
  const fam = encodeURIComponent(name).replace(/%20/g, "+");
  try {
    await addLink(
      `https://fonts.googleapis.com/css2?family=${fam}:wght@400;500;700&display=swap`,
    );
  } catch {
    // some fonts only ship one weight, retry without the weight list
    await addLink(
      `https://fonts.googleapis.com/css2?family=${fam}&display=swap`,
    );
  }
  loaded.add(name);
}

/* ---------- Context ---------- */
const ThemeContext = createContext(null);
export const useTheme = () => useContext(ThemeContext);

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function ThemeProvider({ children }) {
  const [state, setState] = useState(read);
  const [draft, setDraft] = useState(null); // live, unsaved palette

  const allPalettes = [...basePalettes, ...state.customPalettes];
  const allFonts = [...baseFonts, ...state.customFonts];
  const palette =
    allPalettes.find((p) => p.id === state.paletteId) ?? basePalettes[0];
  const font = allFonts.find((f) => f.id === state.fontId) ?? baseFonts[0];
  const motion =
    motionPresets.find((m) => m.id === state.motionId) ?? motionPresets[1];
  const colors = draft ?? palette.colors;

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable */
    }
  }, [state]);

  // apply colors
  useEffect(() => {
    const s = document.documentElement.style;
    s.setProperty("--color-ink", colors.ink);
    s.setProperty("--color-paper", colors.paper);
    s.setProperty("--color-lime", colors.accent);
  }, [colors]);

  // apply fonts (after they load, so there is no flash)
  useEffect(() => {
    let cancelled = false;
    Promise.allSettled([
      ensureFont(font.heading),
      ensureFont(font.body),
      ensureFont(font.mono),
    ]).then(() => {
      if (cancelled) return;
      const s = document.documentElement.style;
      s.setProperty(
        "--font-heading",
        `"${font.heading}", system-ui, sans-serif`,
      );
      s.setProperty("--font-sans", `"${font.body}", system-ui, sans-serif`);
      s.setProperty("--font-mono", `"${font.mono}", ui-monospace, monospace`);
    });
    return () => {
      cancelled = true;
    };
  }, [font]);

  const value = useMemo(
    () => ({
      palette,
      font,
      motion,
      colors,
      allPalettes,
      allFonts,
      motionId: state.motionId,
      setDraft,
      setPaletteId: (id) => setState((s) => ({ ...s, paletteId: id })),
      setFontId: (id) => setState((s) => ({ ...s, fontId: id })),
      setMotionId: (id) => setState((s) => ({ ...s, motionId: id })),

      addPalette: (name, c) => {
        const id = `cp-${Date.now()}`;
        setState((s) => ({
          ...s,
          paletteId: id,
          customPalettes: [
            ...s.customPalettes,
            { id, name, colors: c, custom: true },
          ],
        }));
      },
      removePalette: (id) =>
        setState((s) => ({
          ...s,
          paletteId: s.paletteId === id ? DEFAULTS.paletteId : s.paletteId,
          customPalettes: s.customPalettes.filter((p) => p.id !== id),
        })),

      addFont: async (heading, body) => {
        const h = heading.trim();
        const b = (body || heading).trim();
        if (!h) return { ok: false, error: "Enter a heading font name." };
        try {
          await ensureFont(h);
          await ensureFont(b);
        } catch {
          return {
            ok: false,
            error: "Font not found on Google Fonts. Check the spelling.",
          };
        }
        const id = `cf-${Date.now()}`;
        setState((s) => ({
          ...s,
          fontId: id,
          customFonts: [
            ...s.customFonts,
            {
              id,
              name: `${h} / ${b}`,
              heading: h,
              body: b,
              mono: "JetBrains Mono",
              custom: true,
            },
          ],
        }));
        return { ok: true };
      },
      removeFont: (id) =>
        setState((s) => ({
          ...s,
          fontId: s.fontId === id ? DEFAULTS.fontId : s.fontId,
          customFonts: s.customFonts.filter((f) => f.id !== id),
        })),

      reset: () => {
        setDraft(null);
        setState(DEFAULTS);
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, draft],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
