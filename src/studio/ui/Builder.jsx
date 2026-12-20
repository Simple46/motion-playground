import { useState } from "react";
import { LayoutList, Rocket, Sparkles, Store } from "lucide-react";
import Preview from "./Preview";
import StepBusiness from "./StepBusiness";
import StepSections from "./StepSections";
import StepAnimation from "./StepAnimation";
import StepPublish from "./StepPublish";

const STEPS = [
  { id: "business", label: "Business", icon: Store },
  { id: "sections", label: "Sections", icon: LayoutList },
  { id: "animation", label: "Motion", icon: Sparkles },
  { id: "publish", label: "Publish", icon: Rocket },
];

export default function Builder({ studio }) {
  const { project, saveError, clear } = studio;
  const [step, setStep] = useState("business");
  const [tab, setTab] = useState("edit");
  const [playing, setPlaying] = useState(false);

  const inMotionStep = step === "animation";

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
        <div className="flex items-center gap-3">
          <span className={`label ${saveError ? "!text-red-400" : ""}`}>
            {saveError ? "Not saved: storage is full" : "Saved on this device"}
          </span>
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
            className="mb-4 grid grid-cols-4 gap-1 rounded-full border border-paper/15 p-1"
            aria-label="Steps"
          >
            {STEPS.map(({ id, label, icon: Icon }, i) => (
              <button
                key={id}
                type="button"
                onClick={() => setStep(id)}
                aria-current={step === id ? "step" : undefined}
                className={`label flex items-center justify-center gap-1.5 rounded-full px-1 py-2.5 ${
                  step === id ? "bg-accent !text-ink" : ""
                }`}
              >
                <Icon size={12} className="hidden sm:block" /> {i + 1}. {label}
              </button>
            ))}
          </nav>

          <div className="space-y-5 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto lg:pr-1">
            {step === "business" && <StepBusiness studio={studio} />}
            {step === "sections" && <StepSections studio={studio} />}
            {step === "animation" && <StepAnimation studio={studio} />}
            {step === "publish" && <StepPublish studio={studio} goTo={setStep} />}
          </div>
        </section>

        <section
          className={`${tab === "preview" ? "block" : "hidden"} min-w-0 lg:block lg:h-[calc(100vh-11rem)]`}
        >
          <Preview
            project={project}
            animated={inMotionStep || playing}
            locked={inMotionStep}
            onToggle={() => setPlaying((p) => !p)}
          />
        </section>
      </div>
    </main>
  );
}
