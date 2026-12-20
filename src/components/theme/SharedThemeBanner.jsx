import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, X } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { parseThemeParams } from "../../theme/shareTheme";

export default function SharedThemeBanner() {
  const [searchParams, setSearchParams] = useSearchParams();
  const theme = useTheme();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const shared = parseThemeParams(searchParams);
  if (!shared) return null;

  const dismiss = () => setSearchParams({}, { replace: true });

  const apply = async () => {
    setBusy(true);
    setNote("");

    if (shared.colors) theme.addPalette("Shared theme", shared.colors);
    if (shared.motionId) theme.setMotionId(shared.motionId);

    if (shared.font) {
      const result = await theme.addFont(shared.font.heading, shared.font.body);
      if (!result.ok) {
        setBusy(false);
        setNote(`${result.error} The colours and motion were applied.`);
        return;
      }
    }

    setBusy(false);
    dismiss();
  };

  return (
    <div
      role="status"
      className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-accent/40 bg-accent/5 p-5"
    >
      <div className="min-w-0">
        <p className="font-bold">This link carries a theme</p>
        <p className="mt-1 text-sm text-paper/60">
          Apply it to see the whole site in those colours, fonts and motion style. It is
          saved with your own themes.
        </p>
        {note && <p className="mt-2 text-sm text-accent">{note}</p>}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={apply}
          disabled={busy}
          className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink disabled:opacity-60"
        >
          <Check size={16} /> {busy ? "Applying..." : "Apply"}
        </button>
        <button
          type="button"
          onClick={dismiss}
          className="flex items-center gap-2 rounded-full border border-paper/20 px-5 py-2.5 text-sm transition-colors hover:border-accent"
        >
          <X size={16} /> Ignore
        </button>
      </div>
    </div>
  );
}
