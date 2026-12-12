import type { NumberField, SelectField } from "./types";

export const sex = (defaultValue: "male" | "female" = "male"): SelectField => ({
  kind: "select",
  key: "sex",
  label: "Sex",
  options: [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
  ],
  defaultValue,
  hint: "Used by the published equation, which was fitted on male and female samples.",
});

export const age = (defaultValue = 35): NumberField => ({
  kind: "number",
  key: "age",
  label: "Age",
  unit: "years",
  min: 14,
  max: 100,
  defaultValue,
});

export const weightKg = (defaultValue = 80): NumberField => ({
  kind: "number",
  key: "weight",
  label: "Weight",
  unit: "kg",
  dim: "mass",
  min: 20,
  max: 400,
  step: 0.1,
  defaultValue,
});

export const heightCm = (defaultValue = 175): NumberField => ({
  kind: "number",
  key: "height",
  label: "Height",
  unit: "cm",
  dim: "length",
  min: 120,
  max: 230,
  defaultValue,
});

export const activity = (
  defaultValue: "sedentary" | "light" | "moderate" | "active" | "athlete" = "moderate",
): SelectField => ({
  kind: "select",
  key: "activity",
  label: "Activity on a normal day",
  options: [
    { value: "sedentary", label: "Sedentary — desk job" },
    { value: "light", label: "Light — 1–3 workouts a week" },
    { value: "moderate", label: "Moderate — 3–5 workouts a week" },
    { value: "active", label: "Active — 6–7 workouts a week" },
    { value: "athlete", label: "Athlete — two sessions a day" },
  ],
  defaultValue,
});

export const ACTIVITY_FACTOR: Record<string, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
};

export const ACTIVITY_LABEL: Record<string, string> = {
  sedentary: "Sedentary",
  light: "Lightly active",
  moderate: "Moderately active",
  active: "Very active",
  athlete: "Athlete / physical job",
};

export const mifflin = (kg: number, cm: number, years: number, male: boolean) =>
  10 * kg + 6.25 * cm - 5 * years + (male ? 5 : -161);
