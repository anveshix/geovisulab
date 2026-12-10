"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { Lang } from "./common";

export interface Beat { at: number; en: string; hi: string }

/** Drives a 0..duration clock with requestAnimationFrame; respects prefers-reduced-motion (starts paused). */
export function useClock(duration: number, loop = false) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(() => typeof window === "undefined" ? true : !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [speed, setSpeed] = useState(1);
  const raf = useRef(0);
  const last = useRef(0);
  useEffect(() => {
    if (!playing) return;
    last.current = performance.now();
    const tick = (n: number) => {
      const dt = ((n - last.current) / 1000) * speed; last.current = n;
      setTime((t) => { const v = t + dt; if (v >= duration) { return loop ? v - duration : duration; } return v; });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, speed, duration, loop]);
  useEffect(() => { if (!loop && time >= duration && playing) setPlaying(false); }, [time, duration, loop, playing]);
  const restart = useCallback(() => { setTime(0); setPlaying(true); }, []);
  return { time, setTime, playing, setPlaying, speed, setSpeed, restart, progress: Math.min(1, time / duration) };
}

/** Video-style shell: caption that follows the timeline, play/pause, restart, speed, scrubber with beat markers. */
export function CinematicShell({ lang, clock, duration, beats, children, label }: {
  lang: Lang; clock: ReturnType<typeof useClock>; duration: number; beats: Beat[]; children: React.ReactNode; label: string;
}) {
  const cur = [...beats].reverse().find((b) => clock.time >= b.at) ?? beats[0];
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950/80 overflow-hidden" data-testid="cinematic">
      <div role="img" aria-label={label} className="bg-slate-900">{children}</div>
      <div className="px-4 py-3 text-lg leading-snug text-slate-100 min-h-[4.5rem]" aria-live="polite" data-testid="cinematic-caption">{lang === "hi" ? cur.hi : cur.en}</div>
      <div className="flex items-center gap-3 px-3 pb-3">
        <button aria-label={clock.playing ? "Pause" : "Play"} onClick={() => (clock.time >= duration ? clock.restart() : clock.setPlaying(!clock.playing))} className="min-h-11 min-w-11 grid place-items-center rounded-xl bg-emerald-500 text-slate-950">
          {clock.playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>
        <button aria-label="Restart" onClick={clock.restart} className="min-h-11 min-w-11 grid place-items-center rounded-xl bg-slate-800 text-slate-200"><RotateCcw className="w-5 h-5" /></button>
        <div className="relative flex-1">
          <input aria-label="Timeline" type="range" min={0} max={duration} step={0.05} value={clock.time} onChange={(e) => { clock.setPlaying(false); clock.setTime(Number(e.target.value)); }} className="w-full accent-emerald-400" />
          {beats.map((b) => <span key={b.at} className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-1 h-3 bg-amber-400/80 rounded" style={{ left: `calc(${(b.at / duration) * 100}% * 0.98 + 0.5%)` }} />)}
        </div>
        {[0.5, 1, 2].map((s) => <button key={s} onClick={() => clock.setSpeed(s)} className={`min-h-11 px-3 rounded-xl text-sm font-bold ${clock.speed === s ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-200"}`}>{s}×</button>)}
      </div>
    </div>
  );
}
export const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));
export const seg = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
