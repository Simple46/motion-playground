import { useRef, useState } from "react";
import { Check, Circle, Download, Upload } from "lucide-react";
import Coach from "./Coach";
import { Group } from "./Field";
import { buildSite } from "../generator";
import { isProject, slugify } from "../model";
import { checkReadiness } from "../readiness";
import { createZip, downloadFile } from "../zip";

const GUIDES = [
  {
    id: "netlify",
    name: "Netlify Drop",
    note: "The easiest. Drag, drop, done.",
    steps: [
      "Unzip the file you downloaded. You should see a folder with index.html inside it.",
      "Open app.netlify.com/drop in your browser and sign up for a free account if asked.",
      "Drag the unzipped folder onto the page and wait a few seconds.",
      "Netlify gives you a link ending in .netlify.app. Open it on your phone to check everything.",
      "Open Site configuration, then Change site name, to pick a nicer address.",
    ],
  },
  {
    id: "cloudflare",
    name: "Cloudflare Pages",
    note: "Free, and fast all over the world.",
    steps: [
      "Unzip the file you downloaded.",
      "Create a free account at dash.cloudflare.com.",
      "Find Workers and Pages, create a new Pages project, and choose to upload your own files.",
      "Drag the unzipped folder in and press Deploy.",
      "Open the link it gives you, and test it on your phone.",
    ],
  },
  {
    id: "github",
    name: "GitHub Pages",
    note: "Free, if you already use GitHub.",
    steps: [
      "Unzip the file you downloaded.",
      "On github.com, create a new public repository.",
      "Choose Add file, then Upload files, and drag in everything inside the unzipped folder (not the folder itself).",
      "Open the repository's Settings, then Pages, and choose to deploy from the main branch.",
      "After a minute, your site is live at your-username.github.io/your-repository.",
    ],
  },
];

export default function StepPublish({ studio, goTo }) {
  const { project, start } = studio;
  const [guide, setGuide] = useState("netlify");
  const [downloaded, setDownloaded] = useState(false);
  const [message, setMessage] = useState("");
  const fileInput = useRef(null);

  const checks = checkReadiness(project);
  const open = checks.filter((c) => !c.ok);
  const current = GUIDES.find((g) => g.id === guide);
  const name = slugify(project.business.name) || "my-website";

  const download = () => {
    const site = buildSite(project, { mode: "export" });
    downloadFile(createZip(site), `${name}.zip`, "application/zip");
    setDownloaded(true);
  };

  const backup = () =>
    downloadFile(JSON.stringify(project), `${name}-project.json`, "application/json");

  const restore = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const data = JSON.parse(await file.text());
      if (!isProject(data)) throw new Error("not a project");
      if (!window.confirm("Replace your current site with this backup?")) return;
      start(data);
    } catch {
      setMessage("That file could not be read. Use a backup file from this page.");
    }
  };

  return (
    <div className="space-y-5">
      <Coach title="Almost there">
        <p>
          First, check the list below. Then download your site and put it online for free.
          You do not need to know any code.
        </p>
        <p>
          Your site is a plain folder of files, so it loads fast even on slow connections
          and cheap phones.
        </p>
      </Coach>

      <Group
        title={
          open.length === 0
            ? "Everything looks good"
            : `${open.length} thing${open.length === 1 ? "" : "s"} to check`
        }
      >
        <ul className="space-y-3">
          {checks.map((c) => (
            <li key={c.id} className="flex items-start gap-3">
              {c.ok ? (
                <Check size={16} className="mt-0.5 shrink-0 text-accent" />
              ) : (
                <Circle size={16} className="mt-0.5 shrink-0 text-paper/40" />
              )}
              <div className="min-w-0 flex-1">
                <p className={`text-sm ${c.ok ? "text-paper/60" : "font-bold"}`}>
                  {c.title}
                </p>
                {!c.ok && (
                  <p className="mt-1 text-xs text-paper/60">
                    {c.fix}{" "}
                    <button
                      type="button"
                      onClick={() => goTo(c.step)}
                      className="text-accent underline underline-offset-4"
                    >
                      Fix it
                    </button>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Group>

      <Group title="Download your website">
        <button
          type="button"
          onClick={download}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-bold text-ink"
        >
          <Download size={18} /> Download {name}.zip
        </button>
        <p className="text-xs text-paper/50">
          Inside is your finished website. To look at it first, unzip it and double-click
          index.html.
        </p>
      </Group>

      <Group title="Put it online for free">
        <div className="flex flex-wrap gap-2">
          {GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGuide(g.id)}
              aria-pressed={guide === g.id}
              className={`label rounded-full border px-4 py-2 transition-colors ${
                guide === g.id
                  ? "border-accent bg-accent !text-ink"
                  : "border-paper/15 hover:border-accent hover:text-accent"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        <p className="text-sm text-paper/60">{current.note}</p>
        <ol className="space-y-3">
          {current.steps.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm text-paper/80">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent font-mono text-xs font-bold text-ink">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="text-xs text-paper/50">
          Menu names change now and then. If you get stuck, search for "{current.name}{" "}
          upload a static site".
          {downloaded && " Your download has started, so you are ready for step 1."}
        </p>
      </Group>

      <Group title="Later">
        <p className="text-sm text-paper/70">
          <strong>Your own address</strong> (like yourbusiness.com or .ng): buy it from a
          domain registrar, then follow the "custom domain" help in the service you chose
          above. It usually costs a few thousand naira a year.
        </p>
        <p className="text-sm text-paper/70">
          <strong>Changing something</strong>: open Studio on this device (your site is
          saved here), edit, download a new zip and upload it again the same way.
        </p>
      </Group>

      <Group title="Backup">
        <p className="text-xs text-paper/50">
          Your site is saved in this browser. Keep a backup file in case you clear your
          browser data.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={backup}
            className="label flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            <Download size={13} /> Save a backup
          </button>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="label flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            <Upload size={13} /> Restore a backup
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            onChange={restore}
            className="sr-only"
            aria-label="Restore a backup file"
          />
        </div>
        {message && (
          <p role="status" className="text-sm text-accent">
            {message}
          </p>
        )}
      </Group>
    </div>
  );
}
