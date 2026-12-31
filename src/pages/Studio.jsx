import { useProject } from "../studio/useProject";
import { useStudioImages } from "../studio/useStudioImages";
import Starters from "../studio/ui/Starters";
import Builder from "../studio/ui/Builder";

export default function Studio() {
  const studio = useProject();
  const ready = useStudioImages(studio);

  if (!studio.project) return <Starters onPick={studio.start} />;

  if (!ready) {
    return (
      <main className="grid min-h-[60vh] place-items-center px-6 pt-24">
        <p className="label">Loading your photos...</p>
      </main>
    );
  }

  return <Builder studio={studio} />;
}
