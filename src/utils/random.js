export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function pickWeek(pool) {
  if (!Array.isArray(pool) || pool.length === 0) {
    return DAYS.map(() => "");
  }
  if (pool.length >= 7) {
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 7);
  }
  return Array.from(
    { length: 7 },
    () => pool[Math.floor(Math.random() * pool.length)]
  );
}

export function normalizeStringList(value) {
  return Array.isArray(value)
    ? value
        .filter((s) => typeof s === "string" && s.trim())
        .map((s) => s.trim())
    : [];
}

export function normalizeWeekSlots(value) {
  if (!Array.isArray(value) || value.length !== 7) {
    return DAYS.map(() => "");
  }
  return value.map((s) => (typeof s === "string" ? s : ""));
}

export function normalizeIngredientMatrix(value) {
  if (!Array.isArray(value) || value.length !== 7) {
    return DAYS.map(() => []);
  }
  return value.map((row) => normalizeStringList(row));
}

export function newId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "r-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
}
