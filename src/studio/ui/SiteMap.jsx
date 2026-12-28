import { ArrowRight } from "lucide-react";
import { buildSiteMap } from "../siteMap";

export default function SiteMap({ project }) {
  const map = buildSiteMap(project);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
          Visitors arrive on
        </span>
        <ArrowRight size={14} className="text-paper/50" />
        <strong>{project.pages[0].title}</strong>
      </div>

      {map.map(({ page, home, from, to, unreachable }) => (
        <div key={page.id} className="rounded-2xl border border-paper/10 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="font-bold">{page.title}</p>
            {home && <span className="label">Home page</span>}
          </div>

          <p className="label mt-3">Visitors get here from</p>
          {from.length > 0 ? (
            <ul className="mt-2 space-y-1">
              {from.map((text, i) => (
                <li key={i} className="text-sm text-paper/70">
                  {text}
                </li>
              ))}
            </ul>
          ) : (
            <p
              className={`mt-2 text-sm ${unreachable ? "text-red-400" : "text-paper/50"}`}
            >
              {home
                ? "They arrive here first."
                : "Nothing links here yet. Add it to the menu, or give a button a link to it."}
            </p>
          )}

          <p className="label mt-3">This page sends them to</p>
          {to.length > 0 ? (
            <ul className="mt-2 space-y-1">
              {to.map((entry, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-paper/70">
                  <ArrowRight size={12} className="shrink-0 text-accent" />
                  <span>
                    {entry.target}{" "}
                    <span className="text-paper/40">via "{entry.button}"</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-paper/50">No buttons lead anywhere yet.</p>
          )}
        </div>
      ))}
    </div>
  );
}
