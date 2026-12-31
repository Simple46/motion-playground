import { useState } from "react";
import {
  Files,
  HelpCircle,
  LayoutList,
  Palette,
  Rocket,
  Sparkles,
  Store,
} from "lucide-react";
import Preview from "./Preview";
import StepBusiness from "./StepBusiness";
import StepPages from "./StepPages";
import StepSections from "./StepSections";
import StepAnimation from "./StepAnimation";
import StepPublish from "./StepPublish";
import Tour, { markTourSeen, tourSeen } from "./Tour";
import StepStyle from "./StepStyle";

const STEPS = [
  { id: "business", label: "Business", icon: Store },
  { id: "style", label: "Style", icon: Palette },
  { id: "pages", label: "Pages", icon: Files },
  { id: "sections", label: "Sections", icon: LayoutList },
  { id: "animation", label: "Motion", icon: Sparkles },
  { id: "publish", label: "Publish", icon: Rocket },
];
export default function Builder({ studio }) {
  const { project, saveError, clear } = studio;
  const [step, setStep] = useState("business");
  const [tab, setTab] = useState("edit");
  const [playing, setPlaying] = useState(false);
  const [pageId, setPageId] = useState(project.pages[0].id);
  const [tourOpen, setTourOpen] = useState(() => !tourSeen());

  // if the selected page was deleted, fall back to the home page
  const page = project.pages.find((p) => p.id === pageId) ?? project.pages[0];
  const inMotionStep = step === "animation";

  const closeTour = () => {
    markTourSeen();
    setTourOpen(false);
  };

  const goToStep = (id) => {
    setStep(id);
    setTab("edit");
  };

  const startOver = () => {
    if (
      window.confirm(
        "Start a new site? This clears the current one from this browser. Download your site or a backup first."
      )
    ) {
      clear();
    }
  };

  return (
    <main className="px-4 pt-24 pb-10 md:px-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="label">Studio</p>
          <h1 className="truncate text-2xl font-bold tracking-tight">
            {project.business.name || "Untitled site"}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`label ${saveError ? "!text-red-400" : ""}`}>
            {saveError ? "Not saved: storage is full" : "Saved on this device"}
          </span>
          <button
            type="button"
            onClick={() => setTourOpen(true)}
            className="label flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2 transition-colors hover:border-accent hover:text-accent"
          >
            <HelpCircle size={13} /> Help
          </button>
          <button
            type="button"
            onClick={startOver}
            className="label rounded-full border border-paper/15 px-4 py-2 transition-colors hover:border-accent hover:text-accent"
          >
            New site
          </button>
        </div>
      </div>

      {/* phones: switch between editing and previewing */}
      <div className="mb-4 flex rounded-full border border-paper/15 p-1 lg:hidden">
        {[
          ["edit", "Edit"],
          ["preview", "Preview"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-pressed={tab === id}
            className={`label flex-1 rounded-full px-4 py-2.5 ${tab === id ? "bg-accent !text-ink" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[440px_minmax(0,1fr)]">
        <section className={`${tab === "edit" ? "block" : "hidden"} min-w-0 lg:block`}>
          <nav
            className="no-scrollbar mb-4 flex gap-1 overflow-x-auto rounded-3xl border border-paper/15 p-1"
            aria-label="Steps"
          >
            {STEPS.map(({ id, label, icon: Icon }, i) => (
              <button
                key={id}
                type="button"
                onClick={() => setStep(id)}
                aria-current={step === id ? "step" : undefined}
                className={`flex min-w-[4.5rem] flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 font-mono text-[10px] tracking-wider uppercase ${
                  step === id ? "bg-accent text-ink" : "text-paper/60"
                }`}
              >
                <Icon size={14} />
                {i + 1}. {label}
              </button>
            ))}
          </nav>

          <div className="space-y-5 lg:max-h-[calc(100vh-15rem)] lg:overflow-y-auto lg:pr-1">
            {step === "style" && <StepStyle studio={studio} />}
            {step === "business" && <StepBusiness studio={studio} />}
            {step === "pages" && (
              <StepPages studio={studio} page={page} setPageId={setPageId} />
            )}
            {step === "sections" && (
              <StepSections studio={studio} page={page} setPageId={setPageId} />
            )}
            {step === "animation" && <StepAnimation studio={studio} />}
            {step === "publish" && <StepPublish studio={studio} goTo={goToStep} />}
          </div>
        </section>

        <section
          className={`${tab === "preview" ? "block" : "hidden"} min-w-0 lg:block lg:h-[calc(100vh-11rem)]`}
        >
          <Preview
            project={project}
            pageId={page.id}
            onNavigate={setPageId}
            animated={inMotionStep || playing}
            locked={inMotionStep}
            onToggle={() => setPlaying((p) => !p)}
          />
        </section>
      </div>

      {tourOpen && <Tour onGo={goToStep} onClose={closeTour} />}
    </main>
  );
}
