"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Info, RotateCcw } from "lucide-react";
import { getCalc } from "@/lib/calc/registry";
import { canonical, displayValue, convert } from "@/lib/calc/helpers";
import type { CalcResult, Field, Values } from "@/lib/calc/types";
import { OfferCard } from "@/components/offer-card";
import { CopyResultButton } from "@/components/copy-result-button";

const unitLabel = (field: Field, imperial: boolean) => {
  if (field.kind !== "number") return "";
  if (!field.dim) return field.unit ?? "";
  if (field.dim === "mass") return imperial ? "lb" : "kg";
  return imperial ? "in" : "cm";
};

const round1 = (n: number) => String(Math.round(n * 10) / 10);

export function CalculatorCard({ slug }: { slug: string }) {
  const calc = getCalc(slug);
  const [imperial, setImperial] = useState(false);
  const [values, setValues] = useState<Record<string, string>>(() => {
    if (!calc) return {};
    return Object.fromEntries(
      calc.fields.map((f) => [f.key, f.kind === "number" ? String(f.defaultValue) : f.defaultValue]),
    );
  });

  const hasUnits = calc ? calc.fields.some((f) => f.kind === "number" && f.dim) : false;

  const switchUnits = (next: boolean) => {
    if (next === imperial) return;
    if (!calc) return;
    setValues((prev) => {
      const out = { ...prev };
      for (const f of calc.fields) {
        if (f.kind !== "number" || !f.dim) continue;
        const shown = Number(prev[f.key]);
        if (!Number.isFinite(shown)) continue;
        const metric = convert(shown, f.dim, imperial);
        out[f.key] = round1(displayValue(f, metric, next));
      }
      return out;
    });
    setImperial(next);
  };

  const canon = useMemo<Values>(() => {
    const out: Values = {};
    if (!calc) return out;
    for (const f of calc.fields) {
      const raw = values[f.key];
      if (f.kind === "number") {
        const shown = raw === undefined || raw.trim() === "" ? f.defaultValue : Number(raw);
        out[f.key] = canonical(f, Number.isFinite(shown) ? shown : f.defaultValue, imperial);
      } else {
        out[f.key] = raw ?? f.defaultValue;
      }
    }
    return out;
  }, [calc, values, imperial]);

  if (!calc) return null;

  let result: CalcResult | null = null;
  let failed = false;
  try {
    result = calc.compute(canon);
  } catch {
    failed = true;
  }

  const visible = calc.fields.filter((f) => !f.showIf || String(canon[f.showIf.key]) === f.showIf.equals);
  const copyText = result
    ? [
        `${calc.name} — BodyCalcPro`,
        `${result.primary.label}: ${result.primary.value}`,
        ...(result.secondary ?? []).map((s) => `${s.label}: ${s.value}`),
        ...(result.rows ?? []).map((r) => `${r.label}: ${r.value}`),
        "",
        "https://bodycalcpro.com",
      ].join("\n")
    : "";

  const toneClass =
    result?.band?.tone === "high"
      ? "border-rose/30 bg-rose-soft"
      : result?.band?.tone === "watch"
        ? "border-amber-line bg-amber-soft"
        : "border-mint-line bg-mint-soft";
  const toneText =
    result?.band?.tone === "high" ? "text-rose" : result?.band?.tone === "watch" ? "text-amber" : "text-mint";

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:items-start">
      <div className="card p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[0.95rem] font-extrabold text-ink">Your numbers</h2>
          {hasUnits ? (
            <div className="flex rounded-full border border-line bg-surface p-0.5" role="group" aria-label="Units">
              <button
                type="button"
                onClick={() => switchUnits(false)}
                aria-pressed={!imperial}
                className={`rounded-full px-2.5 py-1 text-[0.72rem] font-bold transition-colors ${!imperial ? "bg-card text-ink shadow-sm" : "text-muted"}`}
              >
                kg · cm
              </button>
              <button
                type="button"
                onClick={() => switchUnits(true)}
                aria-pressed={imperial}
                className={`rounded-full px-2.5 py-1 text-[0.72rem] font-bold transition-colors ${imperial ? "bg-card text-ink shadow-sm" : "text-muted"}`}
              >
                lb · in
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {visible.map((field) => {
            const id = `${calc.slug}-${field.key}`;
            const fullWidth = field.kind === "select" && field.options.some((o) => o.label.length > 26);
            return (
              <div key={field.key} className={fullWidth ? "sm:col-span-2" : ""}>
                <label htmlFor={id} className="field-label">
                  {field.label}
                  {unitLabel(field, imperial) ? (
                    <span className="ml-1 font-medium text-muted">({unitLabel(field, imperial)})</span>
                  ) : null}
                </label>
                {field.kind === "select" ? (
                  <select
                    id={id}
                    className="input mt-1.5"
                    value={String(values[field.key] ?? field.defaultValue)}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  >
                    {field.options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : field.kind === "time" ? (
                  <input
                    id={id}
                    type="time"
                    className="input mt-1.5"
                    value={String(values[field.key] ?? field.defaultValue)}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  />
                ) : (
                  <div className="relative mt-1.5">
                    <input
                      id={id}
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      className={`input tnum ${unitLabel(field, imperial) ? "pr-11" : ""}`}
                      value={values[field.key] ?? ""}
                      onChange={(e) => {
                        const next = e.target.value.replace(/,/g, "").replace(/[^\d.]/g, "");
                        setValues((prev) => ({ ...prev, [field.key]: next }));
                      }}
                    />
                    {unitLabel(field, imperial) ? (
                      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[0.78rem] font-semibold text-muted">
                        {unitLabel(field, imperial)}
                      </span>
                    ) : null}
                  </div>
                )}
                {field.hint ? <p className="field-hint">{field.hint}</p> : null}
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
          <button
            type="button"
            onClick={() =>
              setValues(
                Object.fromEntries(
                  calc.fields.map((f) => [f.key, f.kind === "number" ? String(displayValue(f, f.defaultValue, imperial)) : f.defaultValue]),
                ),
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[0.75rem] font-semibold text-muted hover:bg-surface hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
          <p className="text-[0.72rem] text-muted">Results update as you type</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="card overflow-hidden" aria-live="polite" aria-atomic="true">
          {failed ? (
            <div className="flex items-start gap-2 p-5 text-[0.88rem] text-body">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
              Enter a value within the usual range to see a result.
            </div>
          ) : result ? (
            <>
              <div className="border-b border-line p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="eyebrow text-mint">{result.primary.label}</p>
                    <p
                      className={`tnum mt-1 font-extrabold leading-[1.02] tracking-[-0.035em] text-ink ${
                        result.primary.value.length > 9 ? "text-[2rem]" : result.primary.value.length > 6 ? "text-[2.4rem]" : "text-[2.9rem]"
                      }`}
                    >
                      {result.primary.value}
                    </p>
                    {result.primary.hint ? <p className="mt-1.5 text-[0.82rem] leading-relaxed text-body">{result.primary.hint}</p> : null}
                  </div>
                  <CopyResultButton text={copyText} />
                </div>

                {result.secondary?.length ? (
                  <dl className="mt-4 grid grid-cols-3 gap-2">
                    {result.secondary.slice(0, 3).map((s) => (
                      <div key={s.label} className="rounded-xl border border-line bg-surface px-2.5 py-2">
                        <dt className="text-[0.67rem] font-semibold leading-tight text-muted">{s.label}</dt>
                        <dd className="tnum mt-0.5 text-[0.85rem] font-bold leading-tight text-ink">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {result.secondary && result.secondary.length > 3 ? (
                  <dl className="mt-2 grid grid-cols-2 gap-2">
                    {result.secondary.slice(3).map((s) => (
                      <div key={s.label} className="flex items-baseline justify-between gap-2 border-b border-line py-1 last:border-0">
                        <dt className="text-[0.72rem] text-muted">{s.label}</dt>
                        <dd className="tnum text-[0.78rem] font-semibold text-ink">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>

              {result.bars?.length ? (
                <div className="space-y-2.5 border-b border-line p-5">
                  {result.bars.map((b) => (
                    <div key={b.label}>
                      <div className="flex items-baseline justify-between gap-2 text-[0.76rem]">
                        <span className="font-semibold text-body">{b.label}</span>
                        <span className="tnum font-bold text-ink">{b.value}</span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2">
                        <div
                          className="h-full rounded-full bg-brand"
                          style={{ width: `${Math.max(3, Math.min(100, Math.round(b.ratio * 100)))}%` }}
                        />
                      </div>
                      {b.caption ? <p className="mt-0.5 text-[0.68rem] text-muted">{b.caption}</p> : null}
                    </div>
                  ))}
                </div>
              ) : null}

              {result.rows?.length ? (
                <dl className="divide-y divide-line px-5">
                  {result.rows.map((r) => (
                    <div key={r.label} className="flex items-start justify-between gap-3 py-2.5">
                      <dt className="text-[0.8rem] text-body">
                        {r.label}
                        {r.note ? <span className="mt-0.5 block text-[0.68rem] text-muted">{r.note}</span> : null}
                      </dt>
                      <dd className="tnum shrink-0 text-right text-[0.83rem] font-bold text-ink">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {result.band ? (
                <div className={`m-4 rounded-xl border p-3.5 ${toneClass}`}>
                  <p className={`flex items-start gap-1.5 text-[0.83rem] font-extrabold leading-snug ${toneText}`}>
                    <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
                    {result.band.title}
                  </p>
                  <p className="mt-1 text-[0.79rem] leading-relaxed text-body">{result.band.detail}</p>
                </div>
              ) : null}

              {result.note ? (
                <p className="flex items-start gap-1.5 border-t border-line px-5 py-3 text-[0.73rem] leading-relaxed text-muted">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {result.note}
                </p>
              ) : null}
            </>
          ) : null}
        </div>

        <OfferCard id={calc.offer} line={calc.offerLine} />
      </div>
    </div>
  );
}
