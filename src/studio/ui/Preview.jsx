import { useEffect, useRef, useState } from "react";
import { ExternalLink, Monitor, Play, Smartphone } from "lucide-react";
import { buildSite } from "../generator";

const pill =
  "label flex items-center gap-2 rounded-full border px-4 py-2 transition-colors";

export default function Preview({ project, animated, locked, onToggle }) {
  const [device, setDevice] = useState("mobile");
  const [doc, setDoc] = useState("");
  const frame = useRef(null);
  const scroll = useRef(0);

  // the preview reports how far it is scrolled, so edits do not jump back to the top
  useEffect(() => {
    const onMessage = (e) => {
      if (
        e.source === frame.current?.contentWindow &&
        e.data?.source === "studio-preview"
      ) {
        scroll.current = e.data.y;
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      const site = buildSite(project, {
        mode: "preview",
        animated,
        scrollY: animated ? 0 : scroll.current,
      });
      setDoc(site.html);
    }, 250);
    return () => clearTimeout(id);
  }, [project, animated]);

  const openFull = () => {
    const site = buildSite(project, { mode: "preview", animated: true });
    window.open(
      URL.createObjectURL(new Blob([site.html], { type: "text/html" })),
      "_blank"
    );
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-full border border-paper/15 p-1">
          {[
            ["mobile", Smartphone, "Phone"],
            ["desktop", Monitor, "Computer"],
          ].map(([id, Icon, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setDevice(id)}
              aria-pressed={device === id}
              className={`label flex items-center gap-2 rounded-full px-4 py-2 ${
                device === id ? "bg-accent !text-ink" : ""
              }`}
            >
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onToggle}
            disabled={locked}
            aria-pressed={animated}
            className={`${pill} ${animated ? "border-accent text-accent" : "border-paper/15"} disabled:opacity-60`}
          >
            <Play size={13} /> {animated ? "Animations on" : "Play animations"}
          </button>
          <button
            type="button"
            onClick={openFull}
            className={`${pill} border-paper/15 hover:border-accent hover:text-accent`}
          >
            <ExternalLink size={13} /> Open
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded-3xl border border-paper/15 bg-paper/[0.03] p-2 sm:p-4">
        <div
          className={`mx-auto h-[70vh] overflow-hidden rounded-2xl border border-paper/20 bg-white lg:h-full ${
            device === "mobile" ? "max-w-[390px]" : "max-w-full"
          }`}
        >
          <iframe
            ref={frame}
            title="Preview of your website"
            sandbox="allow-scripts allow-popups"
            srcDoc={doc}
            className="h-full w-full bg-white"
          />
        </div>
      </div>
    </div>
  );
}
