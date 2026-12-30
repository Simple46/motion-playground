import { useState } from "react";
import ToggleRow from "../../components/ui/ToggleRow";
import Coach from "./Coach";
import { Group, TextField } from "./Field";
import { FONTS, MODES, PALETTES, RADII, SPACINGS, TEXT_SPACINGS } from "../model";
import { checkGoogleFont, validFontName } from "../fontCheck";
import { contrast, hexToRgb } from "../../theme/color";

const toHex = ([r, g, b]) =>
  `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const mix = (a, b, amount) => {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return toHex(x.map((v, i) => v * (1 - amount) + y[i] * amount));
};

function Choice({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl border p-3 text-left transition-colors ${
        active ? "border-accent" : "border-paper/10 hover:border-paper/30"
      }`}
    >
      {children}
    </button>
  );
}

function ColourRow({ label, hint, value, onChange, onReset }) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span>
        <span className="block text-sm font-bold">{label}</span>
        {hint && <span className="text-xs text-paper/50">{hint}</span>}
      </span>
      <span className="flex items-center gap-2">
        {onReset && (
          <button type="button" onClick={onReset} className="label hover:text-accent">
            Reset
          </button>
        )}
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="h-10 w-14 cursor-pointer rounded-md border border-paper/20 bg-transparent p-0.5"
        />
      </span>
    </label>
  );
}

export default function StepStyle({ studio }) {
  const { project, setLook } = studio;
  const look = project.look;
  const custom = look.customFont ?? {};

  const view = look.mode === "dark" ? "dark" : "light";
  const [tab, setTab] = useState(view);
  const palette = PALETTES.find((p) => p.id === look.palette) ?? PALETTES[0];

  const base = palette[tab];
  const own = look.custom?.[tab] ?? {};
  const bg = own.bg || base.bg;
  const text = own.text || base.text;
  const surface = own.surface || mix(bg, text, 0.05);
  const ratio = contrast(text, bg);

  const setOwn = (patch) =>
    setLook({ custom: { ...look.custom, [tab]: { ...own, ...patch } } });
  const resetOwn = () =>
    setLook({ custom: { ...look.custom, [tab]: { bg: "", text: "", surface: "" } } });

  /* custom fonts */
  const [draft, setDraft] = useState({
    heading: custom.heading || "",
    body: custom.body || "",
  });
  const [status, setStatus] = useState("");

  const applyFonts = async () => {
    const heading = draft.heading.trim();
    const body = draft.body.trim();

    if (!validFontName(heading) || (body && !validFontName(body))) {
      setStatus("Use only letters, numbers and spaces in a font name.");
      return;
    }

    setStatus("Checking Google Fonts...");
    const [headingQuery, bodyQuery] = await Promise.all([
      checkGoogleFont(heading),
      body ? checkGoogleFont(body) : Promise.resolve(""),
    ]);

    if (!headingQuery || (body && !bodyQuery)) {
      setStatus(
        "We could not find that font on Google Fonts. Check the spelling and your internet connection."
      );
      return;
    }

    setLook({
      font: "custom",
      customFont: { heading, headingQuery, body, bodyQuery: bodyQuery || "" },
    });
    setStatus("Done. Your fonts are applied.");
  };

  return (
    <div className="space-y-5">
      <Coach title="Make it look like yours">
        <p>
          Pick a palette, then change anything you like. Every setting has a sensible
          default, so you can also leave them alone.
        </p>
        <p>
          Spacing and line height follow a fixed scale, so your page stays balanced
          whatever you choose. Check the preview in both light and dark with the sun and
          moon button above it.
        </p>
      </Coach>

      <Group title="Light or dark">
        <div className="grid grid-cols-1 gap-2">
          {MODES.map((m) => (
            <Choice
              key={m.id}
              active={look.mode === m.id}
              onClick={() => setLook({ mode: m.id })}
            >
              <span className="block text-sm font-bold">{m.name}</span>
              <span className="text-xs text-paper/50">{m.text}</span>
            </Choice>
          ))}
        </div>
        <ToggleRow
          label="Let visitors switch"
          hint="Adds a sun and moon button to the top bar. We remember each visitor's choice."
          value={look.modeToggle}
          onChange={(modeToggle) => setLook({ modeToggle })}
        />
      </Group>

      <Group title="Colours">
        <div className="grid grid-cols-2 gap-2">
          {PALETTES.map((p) => (
            <Choice
              key={p.id}
              active={look.palette === p.id}
              onClick={() => setLook({ palette: p.id })}
            >
              <span className="mb-2 flex">
                {[p[view].bg, p[view].accent, p[view].text].map((c, i) => (
                  <span
                    key={i}
                    style={{ background: c }}
                    className="-ml-1.5 h-6 w-6 rounded-full border border-paper/25 first:ml-0"
                  />
                ))}
              </span>
              <span className="text-sm font-bold">{p.name}</span>
            </Choice>
          ))}
        </div>

        <ColourRow
          label="Your brand colour"
          hint="Used for buttons, icons and highlights, in light and dark."
          value={look.brand || palette[view].accent}
          onChange={(brand) => setLook({ brand })}
          onReset={look.brand ? () => setLook({ brand: "" }) : null}
        />
        <ColourRow
          label="Second colour for gradients"
          hint="Optional. Without it, gradients use lighter and darker versions of your brand colour."
          value={look.accent2 || palette[view].accent}
          onChange={(accent2) => setLook({ accent2 })}
          onReset={look.accent2 ? () => setLook({ accent2: "" }) : null}
        />
      </Group>

      <Group title="Your own colours">
        <p className="text-xs text-paper/50">
          Change the background, text and card colours for each mode. Leave them alone to
          use the palette.
        </p>

        <div className="flex rounded-full border border-paper/15 p-1">
          {["light", "dark"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={`label flex-1 rounded-full px-4 py-2 ${tab === id ? "bg-accent !text-ink" : ""}`}
            >
              {id === "light" ? "Light mode" : "Dark mode"}
            </button>
          ))}
        </div>

        <ColourRow
          label="Background"
          value={bg}
          onChange={(v) => setOwn({ bg: v })}
          onReset={own.bg ? () => setOwn({ bg: "" }) : null}
        />
        <ColourRow
          label="Text"
          value={text}
          onChange={(v) => setOwn({ text: v })}
          onReset={own.text ? () => setOwn({ text: "" }) : null}
        />
        <ColourRow
          label="Cards"
          hint="Leave it to get a soft tint of your text colour."
          value={surface}
          onChange={(v) => setOwn({ surface: v })}
          onReset={own.surface ? () => setOwn({ surface: "" }) : null}
        />

        {ratio < 4.5 && (
          <p
            role="status"
            className="rounded-2xl border border-red-400/40 p-3 text-xs text-red-300"
          >
            The text and background are too close in brightness ({ratio.toFixed(1)}:1).
            People will struggle to read it. Aim for 4.5:1 or more.
          </p>
        )}

        <button
          type="button"
          onClick={resetOwn}
          className="label rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
        >
          Reset {tab} colours
        </button>
      </Group>

      <Group title="Fonts">
        <div className="space-y-2">
          {FONTS.map((f) => (
            <Choice
              key={f.id}
              active={look.font === f.id}
              onClick={() => setLook({ font: f.id })}
            >
              <span className="block text-sm font-bold">{f.name}</span>
              <span className="text-xs text-paper/50">{f.note}</span>
            </Choice>
          ))}
          <Choice
            active={look.font === "custom"}
            onClick={() => custom.headingQuery && setLook({ font: "custom" })}
          >
            <span className="block text-sm font-bold">My own Google fonts</span>
            <span className="text-xs text-paper/50">
              {custom.headingQuery
                ? `${custom.heading}${custom.body ? ` and ${custom.body}` : ""}`
                : "Type any font name below."}
            </span>
          </Choice>
        </div>

        <div className="space-y-3 rounded-2xl border border-paper/10 p-4">
          <TextField
            label="Heading font"
            value={draft.heading}
            onChange={(heading) => setDraft({ ...draft, heading })}
            placeholder="Outfit"
            hint="Any font from fonts.google.com, written the way it appears there."
          />
          <TextField
            label="Body font (optional)"
            value={draft.body}
            onChange={(body) => setDraft({ ...draft, body })}
            placeholder="Inter"
            hint="Leave empty to use the heading font for body text too."
          />
          <button
            type="button"
            onClick={applyFonts}
            disabled={!draft.heading.trim()}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink disabled:opacity-50"
          >
            Check and use these fonts
          </button>
          {status && (
            <p role="status" className="text-xs text-accent">
              {status}
            </p>
          )}
        </div>
      </Group>

      <Group title="Spacing">
        <div>
          <p className="mb-2 text-sm font-bold">Space between sections</p>
          <div className="grid grid-cols-3 gap-2">
            {SPACINGS.map((s) => (
              <Choice
                key={s.id}
                active={look.spacing === s.id}
                onClick={() => setLook({ spacing: s.id })}
              >
                <span className="text-sm font-bold">{s.name}</span>
              </Choice>
            ))}
          </div>
          <p className="mt-2 text-xs text-paper/50">
            {SPACINGS.find((s) => s.id === look.spacing)?.text}
          </p>
        </div>

        <div>
          <p className="mb-2 text-sm font-bold">Space between lines of text</p>
          <div className="grid grid-cols-3 gap-2">
            {TEXT_SPACINGS.map((t) => (
              <Choice
                key={t.id}
                active={look.textSpacing === t.id}
                onClick={() => setLook({ textSpacing: t.id })}
              >
                <span className="text-sm font-bold">{t.name}</span>
              </Choice>
            ))}
          </div>
          <p className="mt-2 text-xs text-paper/50">
            {TEXT_SPACINGS.find((t) => t.id === look.textSpacing)?.text}
          </p>
        </div>

        <div>
          <p className="mb-2 text-sm font-bold">Corners</p>
          <div className="grid grid-cols-3 gap-2">
            {RADII.map((r) => (
              <Choice
                key={r.id}
                active={look.radius === r.id}
                onClick={() => setLook({ radius: r.id })}
              >
                <span className="text-sm font-bold">{r.name}</span>
              </Choice>
            ))}
          </div>
        </div>
      </Group>

      <Group title="Gradients">
        <ToggleRow
          label="Soft glow behind the top of the page"
          hint="A gentle light in your brand colour behind the first section."
          value={look.heroGlow}
          onChange={(heroGlow) => setLook({ heroGlow })}
        />
        <ToggleRow
          label="Gradient buttons"
          hint="Main buttons fade from one shade to another instead of a flat colour."
          value={look.gradientButtons}
          onChange={(gradientButtons) => setLook({ gradientButtons })}
        />
      </Group>
    </div>
  );
}
