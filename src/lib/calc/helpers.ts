import type { Values, Field, Dim } from "./types";

export const num = (v: Values, key: string, fallback = 0): number => {
  const raw = v[key];
  const x = typeof raw === "number" ? raw : Number(String(raw ?? "").replace(/,/g, ""));
  return Number.isFinite(x) ? x : fallback;
};

export const str = (v: Values, key: string, fallback = ""): string => {
  const raw = v[key];
  return raw === undefined || raw === null ? fallback : String(raw);
};

export const pick = <T,>(v: Values, key: string, table: Record<string, T>, fallback: T): T => {
  const key2 = str(v, key);
  return key2 in table ? (table[key2] as T) : fallback;
};

export const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));

export const r0 = (x: number) => Math.round(x).toLocaleString("en-US");
export const r1 = (x: number) => (Math.round(x * 10) / 10).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const r2 = (x: number) => (Math.round(x * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const kgToLb = (kg: number) => kg * 2.2046226;
export const lbToKg = (lb: number) => lb / 2.2046226;
export const cmToIn = (cm: number) => cm / 2.54;
export const inToCm = (inch: number) => inch * 2.54;

export const massBoth = (kg: number) => `${r1(kg)} kg (${r1(kgToLb(kg))} lb)`;

/** "22:30" -> 1350 */
export const toMinutes = (hhmm: string): number | null => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
};

/** 1350 -> "22:30" (wraps around midnight) */
export const toClock = (minutes: number): string => {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

export const clock12 = (minutes: number): string => {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const mm = m % 60;
  const ampm = h24 < 12 ? "AM" : "PM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${ampm}`;
};

export const convert = (value: number, dim: Dim | undefined, imperial: boolean): number => {
  if (!dim) return value;
  if (dim === "mass") return imperial ? lbToKg(value) : value;
  return imperial ? inToCm(value) : value;
};

export const fieldDefault = (field: Field): number | string =>
  field.kind === "select" || field.kind === "time" ? field.defaultValue : field.defaultValue;

/** Convert a stored display value into the canonical metric value a formula expects. */
export const canonical = (field: Field, value: number | string, imperial: boolean): number => {
  if (field.kind !== "number") return Number(value) || 0;
  const parsed = typeof value === "number" ? value : Number(String(value).replace(/,/g, ""));
  return convert(Number.isFinite(parsed) ? parsed : field.defaultValue, field.dim, imperial);
};

export const displayValue = (field: Field, canonicalValue: number, imperial: boolean): number => {
  if (field.kind !== "number" || !field.dim) return canonicalValue;
  return imperial ? (field.dim === "mass" ? kgToLb(canonicalValue) : cmToIn(canonicalValue)) : canonicalValue;
};
