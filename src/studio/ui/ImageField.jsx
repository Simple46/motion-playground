import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { compressImage, imageBytes } from "../images";
import { resolveImage, saveImage } from "../imageStore";
import { TextField } from "./Field";

export default function ImageField({ label, hint, value, onChange, keepAlpha = false }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const picture = resolveImage(value.src);

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setBusy(true);
    setError("");

    try {
      const dataUrl = await compressImage(file, { keepAlpha });

      let src = dataUrl;
      try {
        src = await saveImage(dataUrl);
      } catch {
        /* storage is blocked, so the photo stays inside the project */
      }

      onChange({ ...value, src });
    } catch {
      setError("That picture could not be used. Try a JPG, PNG or WebP file.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-bold">{label}</p>

      <div className="flex items-center gap-3">
        {picture ? (
          <img
            src={picture}
            alt=""
            className="h-16 w-16 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-dashed border-paper/20 text-paper/40">
            <ImagePlus size={20} />
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => input.current?.click()}
            disabled={busy}
            className="label rounded-full border border-paper/20 px-4 py-2 transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
          >
            {busy ? "Preparing..." : value.src ? "Replace" : "Choose a picture"}
          </button>
          {value.src && (
            <button
              type="button"
              onClick={() => onChange({ src: "", alt: "" })}
              className="label flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              <Trash2 size={12} /> Remove
            </button>
          )}
        </div>

        <input
          ref={input}
          type="file"
          accept="image/*"
          onChange={pick}
          className="sr-only"
          aria-label={label}
        />
      </div>

      {picture && (
        <p className="text-xs text-paper/50">
          Saved as a light WebP picture ({Math.round(imageBytes(picture) / 1024)} KB).
        </p>
      )}
      {hint && <p className="text-xs text-paper/50">{hint}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}

      {value.src && (
        <TextField
          label="Describe the picture"
          value={value.alt}
          onChange={(alt) => onChange({ ...value, alt })}
          maxLength={120}
          hint="A short description for people who cannot see it. Google uses it too."
        />
      )}
    </div>
  );
}
