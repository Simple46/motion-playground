/**
 * Closed-form solution of a spring moving from 0 to 1, starting at rest:
 * m·x'' + c·x' + k·(x - 1) = 0
 *
 * ζ (zeta) is the damping ratio and decides the personality:
 *   ζ < 1   bouncy (overshoots, then settles)
 *   ζ = 1   critically damped (fastest way to settle without overshoot)
 *   ζ > 1   overdamped (slow, no bounce)
 */

const LIMIT = 10; // seconds to scan
const STEP = 0.005;
const REST_BAND = 0.01; // within 1% of the target counts as settled

export function springAt(t, { stiffness: k, damping: c, mass: m }) {
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));

  // critically damped (with a tolerance so the maths never divides by ~0)
  if (Math.abs(zeta - 1) < 1e-4) {
    return 1 - Math.exp(-omega0 * t) * (1 + omega0 * t);
  }

  if (zeta < 1) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    const decay = Math.exp(-zeta * omega0 * t);
    return (
      1 -
      decay * (Math.cos(omegaD * t) + ((zeta * omega0) / omegaD) * Math.sin(omegaD * t))
    );
  }

  const root = omega0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -zeta * omega0 + root;
  const r2 = -zeta * omega0 - root;
  return 1 + (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r1 - r2);
}

function describe(zeta) {
  if (zeta < 0.3) return "Very bouncy";
  if (zeta < 0.7) return "Bouncy";
  if (zeta < 0.98) return "Slight bounce";
  if (zeta <= 1.02) return "Critically damped";
  return "Overdamped, no bounce";
}

export function analyze(params) {
  const { stiffness: k, damping: c, mass: m } = params;
  const zeta = c / (2 * Math.sqrt(k * m));

  let peak = 0;
  let settle = 0;

  for (let t = 0; t <= LIMIT; t += STEP) {
    const x = springAt(t, params);
    if (x > peak) peak = x;
    if (Math.abs(x - 1) > REST_BAND) settle = t;
  }

  return {
    zeta,
    overshoot: Math.max(0, (peak - 1) * 100),
    settle: Math.min(settle + STEP, LIMIT),
    feel: describe(zeta),
  };
}

export function curvePoints(params, duration, count = 160) {
  return Array.from({ length: count + 1 }, (_, i) => {
    const t = (i / count) * duration;
    return [t, springAt(t, params)];
  });
}
