"use client";
import React from "react";

export type Lang = "en" | "hi";
export const t = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

export function Slider({ label, value, min, max, step = 1, onChange, unit = "" }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string }) {
  return (
    <label className="flex items-center gap-3 text-sm text-slate-200">
      <span className="w-40 shrink-0 font-semibold">{label}</span>
      <input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="flex-1 accent-emerald-400 h-2" />
      <span className="w-24 text-right font-mono text-emerald-300">{Number.isInteger(value) ? value : value.toFixed(1)}{unit}</span>
    </label>
  );
}

export function Chips<T extends string>({ options, value, onChange }: { options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {options.map((o) => (
        <button key={o.id} role="tab" aria-selected={value === o.id} onClick={() => onChange(o.id)}
          className={`px-3 py-1.5 rounded-xl text-sm font-semibold border transition ${value === o.id ? "bg-emerald-500 text-slate-950 border-emerald-300" : "bg-slate-900 text-slate-200 border-slate-600 hover:bg-slate-800"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Panel({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-3 space-y-3">{children}</div>;
}

export function Fact({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/80 border border-slate-700 rounded-xl p-3">{children}</p>;
}
