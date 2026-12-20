import { analyze, springAt } from "../../theme/springMath";
import { motionPresets } from "../../theme/presets";

export function easing(feelId) {
  const preset = motionPresets.find((p) => p.id === feelId) ?? motionPresets[1];
  const params = {
    stiffness: preset.spring.stiffness,
    damping: preset.spring.damping,
    mass: 1,
  };

  const { settle } = analyze(params);
  const steps = 36;
  const points = Array.from({ length: steps + 1 }, (_, i) =>
    springAt((i / steps) * settle, params).toFixed(3)
  );
  points[steps] = "1";

  return {
    linear: `linear(${points.join(", ")})`,
    duration: Math.min(1.4, Math.max(0.5, settle)).toFixed(2),
    stagger: preset.stagger,
  };
}
