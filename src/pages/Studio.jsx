import { useProject } from "../studio/useProject";
import Starters from "../studio/ui/Starters";
import Builder from "../studio/ui/Builder";

export default function Studio() {
  const studio = useProject();

  if (!studio.project) return <Starters onPick={studio.start} />;
  return <Builder studio={studio} />;
}
