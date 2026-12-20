import { Lightbulb } from "lucide-react";

// A friendly explanation shown at the top of every step
export default function Coach({ title, children }) {
  return (
    <div className="rounded-3xl border border-accent/30 bg-accent/5 p-5">
      <p className="mb-2 flex items-center gap-2 text-sm font-bold text-accent">
        <Lightbulb size={16} /> {title}
      </p>
      <div className="space-y-2 text-sm text-paper/70">{children}</div>
    </div>
  );
}
