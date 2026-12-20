// Control values <-> URL query. Only values that differ from the defaults are stored.

export function valuesToParams(item, values) {
  const params = new URLSearchParams();

  item.controls.forEach((c) => {
    const value = values[c.key];
    if (value === c.defaultValue) return;
    params.set(c.key, c.type === "toggle" ? (value ? "1" : "0") : String(value));
  });

  return params;
}

export function paramsToValues(item, params) {
  const values = {};
  let shared = false;

  item.controls.forEach((c) => {
    const raw = params.get(c.key);

    if (raw === null) {
      values[c.key] = c.defaultValue;
      return;
    }

    shared = true;
    if (c.type === "toggle") {
      values[c.key] = raw === "1";
    } else {
      const n = Number(raw);
      values[c.key] = Number.isFinite(n)
        ? Math.min(c.max, Math.max(c.min, n))
        : c.defaultValue;
    }
  });

  return { values, shared };
}

// Makes any object safe to use as this experiment's values (used for imports)
export function clampValues(item, raw) {
  const values = {};

  item.controls.forEach((c) => {
    const value = raw[c.key];

    if (c.type === "toggle") {
      values[c.key] = typeof value === "boolean" ? value : c.defaultValue;
    } else if (typeof value === "number" && Number.isFinite(value)) {
      values[c.key] = Math.min(c.max, Math.max(c.min, value));
    } else {
      values[c.key] = c.defaultValue;
    }
  });

  return values;
}

// Checks a setup from a file. Returns a clean setup, or null if it is not usable.
export function sanitizeSetup(raw, experiments) {
  if (!raw || typeof raw !== "object") return null;

  const item = experiments.find((e) => e.id === raw.experimentId);
  if (
    !item ||
    typeof raw.name !== "string" ||
    !raw.values ||
    typeof raw.values !== "object"
  ) {
    return null;
  }

  return {
    id: typeof raw.id === "string" ? raw.id : crypto.randomUUID(),
    experimentId: item.id,
    name: raw.name.slice(0, 60) || "Untitled setup",
    values: clampValues(item, raw.values),
    createdAt: Number(raw.createdAt) || Date.now(),
  };
}

// A few short phrases about what was changed, for the collection page
export function describeChanges(item, values, limit = 4) {
  return item.controls
    .filter((c) => values[c.key] !== c.defaultValue)
    .slice(0, limit)
    .map((c) => {
      const value = values[c.key];
      if (c.type === "toggle") return `${c.label} ${value ? "on" : "off"}`;
      return `${c.label} ${c.format ? c.format(value) : value}`;
    });
}
