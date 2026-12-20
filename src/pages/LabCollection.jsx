import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, Download, Heart, Link2, Trash2, Upload } from "lucide-react";
import { lab } from "../data/lab";
import { describeChanges, sanitizeSetup, valuesToParams } from "../lab/shareLinks";
import { absoluteLink } from "../lib/share";
import { useCopy } from "../hooks/useCopy";
import { useSavedExperiments } from "../hooks/useSavedExperiments";
import { useSavedSetups } from "../hooks/useSavedSetups";

const pill =
  "label flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent";

function download(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "motion-playground-collection.json";
  link.click();
  URL.revokeObjectURL(url);
}

function SetupRow({ setup, item, onRemove }) {
  const { copied, copy } = useCopy();
  const params = valuesToParams(item, setup.values);
  const changes = describeChanges(item, setup.values);
  const Icon = item.icon;

  return (
    <li className="rounded-2xl border border-paper/10 bg-paper/[0.02] p-5">
      <div className="flex items-start gap-4">
        <Icon size={22} className="mt-1 shrink-0 text-accent" />
        <div className="min-w-0 flex-1">
          <p className="label mb-1">{item.title}</p>
          <p className="truncate text-lg font-bold">{setup.name}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {changes.length === 0 ? (
              <span className="label rounded-full border border-paper/10 px-3 py-1">
                Default settings
              </span>
            ) : (
              changes.map((text) => (
                <span
                  key={text}
                  className="label rounded-full border border-paper/10 px-3 py-1"
                >
                  {text}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link to={`/lab/${item.id}?${params}`} className={pill}>
          Open
        </Link>
        <button
          type="button"
          onClick={() => copy(absoluteLink(`/lab/${item.id}`, params))}
          className={pill}
        >
          {copied ? <Check size={13} /> : <Link2 size={13} />}
          {copied ? "Copied" : "Copy link"}
        </button>
        <button type="button" onClick={() => onRemove(setup.id)} className={pill}>
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </li>
  );
}

export default function LabCollection() {
  const { saved, toggle, merge: mergeSaved } = useSavedExperiments();
  const { setups, remove, merge: mergeSetups } = useSavedSetups();
  const fileInput = useRef(null);
  const [message, setMessage] = useState("");

  const savedItems = lab.filter((e) => saved.includes(e.id));

  const handleExport = () => {
    download({ version: 1, saved, setups });
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const data = JSON.parse(await file.text());

      const incoming = (Array.isArray(data.setups) ? data.setups : [])
        .map((s) => sanitizeSetup(s, lab))
        .filter(Boolean);
      const ids = (Array.isArray(data.saved) ? data.saved : []).filter((id) =>
        lab.some((exp) => exp.id === id)
      );

      mergeSetups(incoming);
      mergeSaved(ids);
      setMessage(
        `Imported ${incoming.length} setups and ${ids.length} saved experiments.`
      );
    } catch {
      setMessage("That file could not be read. Use a file exported from this page.");
    }
  };

  return (
    <main className="px-6 pt-32 pb-24 md:px-16">
      <header className="mb-12">
        <Link to="/lab" className={`${pill} mb-6 w-fit`}>
          <ArrowLeft size={13} /> All experiments
        </Link>
        <p className="label mb-4">
          <span className="text-accent">Lab</span> — Collection
        </p>
        <h1 className="text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-7xl">
          My collection
        </h1>
        <p className="mt-4 max-w-xl text-lg text-paper/60">
          Experiments you saved and setups you named. Everything lives in this browser, so
          export a backup if you want to move it to another device.
        </p>
      </header>

      <div className="mx-auto max-w-4xl space-y-12">
        {/* Saved experiments */}
        <section>
          <p className="label mb-4">Saved experiments ({savedItems.length})</p>

          {savedItems.length === 0 ? (
            <p className="text-paper/60">
              Nothing saved yet. Tap the heart on an experiment to keep it here.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {savedItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="relative">
                    <Link
                      to={`/lab/${item.id}`}
                      className="flex items-center gap-4 rounded-2xl border border-paper/10 p-4 pr-14 transition-colors hover:border-accent"
                    >
                      <Icon size={24} className="shrink-0 text-accent" />
                      <div className="min-w-0">
                        <p className="truncate font-bold">{item.title}</p>
                        <p className="label mt-1 truncate">{item.tags.join(" · ")}</p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-label={`Remove ${item.title} from saved`}
                      className="absolute top-1/2 right-3 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-accent"
                    >
                      <Heart size={16} fill="currentColor" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* My setups */}
        <section>
          <p className="label mb-4">My setups ({setups.length})</p>

          {setups.length === 0 ? (
            <p className="text-paper/60">
              No setups yet. Open an experiment, tweak it, and use "Save" under Share and
              save.
            </p>
          ) : (
            <ul className="space-y-3">
              {setups.map((setup) => {
                const item = lab.find((e) => e.id === setup.experimentId);
                return item ? (
                  <SetupRow key={setup.id} setup={setup} item={item} onRemove={remove} />
                ) : null;
              })}
            </ul>
          )}
        </section>

        {/* Backup */}
        <section className="rounded-3xl border border-paper/10 bg-paper/[0.02] p-6">
          <p className="label mb-3">Backup</p>
          <p className="mb-5 text-paper/60">
            Export your collection as a file and import it on another browser or device.
          </p>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={handleExport} className={pill}>
              <Download size={13} /> Export
            </button>
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className={pill}
            >
              <Upload size={13} /> Import
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json,.json"
              onChange={handleImport}
              className="sr-only"
              aria-label="Import a collection file"
            />
          </div>

          {message && (
            <p role="status" className="mt-4 text-sm text-accent">
              {message}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
