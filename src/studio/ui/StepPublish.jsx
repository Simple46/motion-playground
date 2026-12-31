import { useEffect, useRef, useState } from "react";
import { Check, Circle, Download, Link2, MessageCircle, Upload } from "lucide-react";
import Coach from "./Coach";
import { Group, inputClass } from "./Field";
import { buildSite } from "../generator";
import { isProject, migrate, slugify } from "../model";
import { loadImages } from "../imageStore";
import { embedImages, moveImagesToStore, photoIds } from "../photos";
import { checkReadiness } from "../readiness";
import { createZip, downloadFile } from "../zip";
import { useCopy } from "../../hooks/useCopy";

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

const LAUNCH_KEY = "mp-studio-launch";
const LAUNCH_STEPS = [
  "Unzip the file and open index.html. Click through every page.",
  "Upload it using one of the guides above.",
  "Open your live link on your phone, and on a friend's phone.",
  "Put the link in your WhatsApp status and your Instagram bio.",
  "Add it to your Google Business Profile, so people who search for you find it.",
  "Send the link to three customers and ask if anything is unclear.",
];

function readLaunch() {
  try {
    const saved = JSON.parse(localStorage.getItem(LAUNCH_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Accepts "mysite.netlify.app" or a full address. Returns "" when it is not an address.
function cleanLink(raw) {
  const value = raw.trim();
  if (!value) return "";

  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return url.hostname.includes(".") ? url.href : "";
  } catch {
    return "";
  }
}

export default function StepPublish({ studio, goTo }) {
  const { project, start } = studio;
  const { copied, copy } = useCopy();
  const [guide, setGuide] = useState("netlify");
  const [downloaded, setDownloaded] = useState(false);
  const [message, setMessage] = useState("");
  const [liveLink, setLiveLink] = useState("");
  const [done, setDone] = useState(readLaunch);
  const fileInput = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(LAUNCH_KEY, JSON.stringify(done));
    } catch {
      /* storage unavailable */
    }
  }, [done]);

  const checks = checkReadiness(project);
  const open = checks.filter((c) => !c.ok);
  const current = GUIDES.find((g) => g.id === guide);
  const name = slugify(project.business.name) || "my-website";

  const link = cleanLink(liveLink);
  const share = `Our website is now live: ${link}`;

  const download = () => {
    const site = buildSite(project, { mode: "export" });
    downloadFile(createZip(site), `${name}.zip`, "application/zip");
    setDownloaded(true);
  };

  // backups carry the real photos, so a restore is complete
  const backup = async () => {
    const full = await embedImages(project);
    downloadFile(JSON.stringify(full), `${name}-project.json`, "application/json");
  };

  const restore = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const data = JSON.parse(await file.text());
      if (!isProject(data)) throw new Error("not a project");
      if (!window.confirm("Replace your current site with this backup?")) return;

      const stored = await moveImagesToStore(migrate(data));
      await loadImages(photoIds(stored));
      start(stored);
      setMessage("Backup restored.");
    } catch {
      setMessage("That file could not be read. Use a backup file from this page.");
    }
  };

  const toggleStep = (i) =>
    setDone((all) => {
      const next = [...all];
      next[i] = !next[i];
      return next;
    });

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

      <Group title="After it is online">
        <ul className="space-y-2">
          {LAUNCH_STEPS.map((text, i) => (
            <li key={text}>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(done[i])}
                  onChange={() => toggleStep(i)}
                  className="mt-1 h-4 w-4 shrink-0 accent-accent"
                />
                <span
                  className={done[i] ? "text-paper/50 line-through" : "text-paper/80"}
                >
                  {text}
                </span>
              </label>
            </li>
          ))}
        </ul>

        <div className="space-y-3 border-t border-paper/10 pt-4">
          <label htmlFor="live-link" className="block text-sm font-bold">
            Paste your live link
          </label>
          <input
            id="live-link"
            value={liveLink}
            onChange={(e) => setLiveLink(e.target.value)}
            placeholder="yourbusiness.netlify.app"
            className={inputClass}
          />

          {link ? (
            <>
              <p className="rounded-2xl border border-paper/10 p-3 text-sm text-paper/70">
                {share}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copy(share)}
                  className="label flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? <Check size={13} /> : <Link2 size={13} />}{" "}
                  {copied ? "Copied" : "Copy message"}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(share)}`}
                  target="_blank"
                  rel="noopener"
                  className="label flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageCircle size={13} /> Send on WhatsApp
                </a>
              </div>
            </>
          ) : (
            <p className="text-xs text-paper/50">
              Once your site is online, paste its link here and we will write a message
              you can share.
            </p>
          )}
        </div>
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
          Your site and photos are saved in this browser. Keep a backup file in case you
          clear your browser data. It includes your photos.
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
