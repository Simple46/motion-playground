import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Check, Link2, Trash2 } from "lucide-react";
import { useSavedSetups } from "../../hooks/useSavedSetups";
import { useCopy } from "../../hooks/useCopy";
import { absoluteLink } from "../../lib/share";
import { valuesToParams } from "../../lab/shareLinks";

export default function SetupsPanel({ item, values, onApply }) {
  const { add, remove, forExperiment } = useSavedSetups();
  const { copied, copy } = useCopy();
  const [name, setName] = useState("");

  const mine = forExperiment(item.id);
  const link = absoluteLink(`/lab/${item.id}`, valuesToParams(item, values));

  const save = (e) => {
    e.preventDefault();
    add(item.id, name, values);
    setName("");
  };

  return (
    <section className="min-w-0 rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
      <p className="label mb-4">Share and save</p>

      <div className="flex min-w-0 items-center gap-2">
        <input
          readOnly
          value={link}
          aria-label="Share link"
          onFocus={(e) => e.target.select()}
          className="min-w-0 flex-1 rounded-full border border-paper/15 bg-transparent px-4 py-2.5 font-mono text-xs outline-none focus:border-accent"
        />
        <button
          type="button"
          onClick={() => copy(link)}
          className="flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-ink"
        >
          {copied ? <Check size={16} /> : <Link2 size={16} />}
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>

      <form onSubmit={save} className="mt-4 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          placeholder="Name this setup"
          aria-label="Setup name"
          className="min-w-0 flex-1 rounded-full border border-paper/15 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="label flex shrink-0 items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
        >
          <Bookmark size={14} /> Save
        </button>
      </form>

      {mine.length > 0 && (
        <ul className="mt-5 space-y-2">
          {mine.map((s) => (
            <li key={s.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onApply(s.values)}
                className="min-w-0 flex-1 truncate rounded-full border border-paper/15 px-4 py-2 text-left text-sm transition-colors hover:border-accent"
              >
                {s.name}
              </button>
              <button
                type="button"
                onClick={() => remove(s.id)}
                aria-label={`Delete ${s.name}`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-paper/50 transition-colors hover:text-accent"
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-sm text-paper/50">
        Setups are saved in this browser.{" "}
        <Link to="/lab/collection" className="text-accent underline underline-offset-4">
          See your collection
        </Link>
      </p>
    </section>
  );
}
