"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Maximize, Sun, Moon, MousePointer2, Type, EyeOff, ChevronUp, ChevronDown } from "lucide-react";

const K = "geovisulab:present";
type Prefs = { theme: "dark" | "light"; scale: number };
const clampScale = (n: number) => Math.min(1.6, Math.max(0.8, Math.round(n * 100) / 100));

/** Smart-class presenter tools: fullscreen, light/dark for bright rooms, laser pointer, text size, blackout. Keys: F T L B + − */
export default function PresenterBar() {
  const [prefs, setPrefs] = useState<Prefs>({ theme: "dark", scale: 1 });
  const [laser, setLaser] = useState(false);
  const [black, setBlack] = useState(false);
  const [open, setOpen] = useState(true);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(K) ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setPrefs({ theme: saved.theme === "light" ? "light" : "dark", scale: clampScale(Number(saved.scale) || 1) });
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme;
    document.documentElement.style.setProperty("--ui-scale", String(prefs.scale));
    try {
      localStorage.setItem(K, JSON.stringify(prefs));
    } catch {
      /* ignore */
    }
  }, [prefs]);

  useEffect(() => {
    const onFs = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    if (!laser) return;
    const mv = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerdown", mv);
    return () => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerdown", mv);
    };
  }, [laser]);

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);
  const toggleTheme = useCallback(() => setPrefs((p) => ({ ...p, theme: p.theme === "dark" ? "light" : "dark" })), []);
  const bump = useCallback((d: number) => setPrefs((p) => ({ ...p, scale: clampScale(p.scale + d) })), []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (black) {
        setBlack(false);
        e.preventDefault();
        return;
      }
      const k = e.key.toLowerCase();
      if (k === "f") toggleFull();
      else if (k === "t") toggleTheme();
      else if (k === "l") setLaser((v) => !v);
      else if (k === "b") setBlack(true);
      else if (k === "+" || k === "=") bump(0.1);
      else if (k === "-") bump(-0.1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [black, toggleFull, toggleTheme, bump]);

  const btn = "p-2.5 rounded-xl border text-slate-200 hover:text-white transition flex items-center gap-1.5 text-sm font-semibold";
  const idle = "bg-slate-900/95 border-slate-600 hover:bg-slate-800";
  const on = "bg-red-600 border-red-400 text-white";

  return (
    <>
      <div
        data-testid="presenter-bar"
        role="toolbar"
        aria-label="Presenter tools"
        className="fixed bottom-3 right-3 z-[2000] flex items-center gap-2 bg-slate-950/90 backdrop-blur border border-slate-700 rounded-2xl p-2 shadow-2xl"
      >
        <button aria-label={open ? "Hide presenter tools" : "Show presenter tools"} onClick={() => setOpen((o) => !o)} className={`${btn} ${idle}`}>
          {open ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
          {!open && <span>Present</span>}
        </button>
        {open && (
          <>
            <button aria-label="Fullscreen (F)" aria-pressed={full} onClick={toggleFull} className={`${btn} ${idle}`} title="Fullscreen (F)">
              <Maximize className="w-5 h-5" />
            </button>
            <button aria-label={prefs.theme === "dark" ? "Switch to light theme (T)" : "Switch to dark theme (T)"} onClick={toggleTheme} className={`${btn} ${idle}`} title="Light / dark (T)">
              {prefs.theme === "dark" ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5 text-sky-300" />}
            </button>
            <button aria-label="Laser pointer (L)" aria-pressed={laser} onClick={() => setLaser((v) => !v)} className={`${btn} ${laser ? on : idle}`} title="Laser pointer (L)">
              <MousePointer2 className="w-5 h-5" />
            </button>
            <button aria-label="Smaller text (−)" onClick={() => bump(-0.1)} className={`${btn} ${idle}`} title="Smaller text (−)">
              <Type className="w-3.5 h-3.5" />−
            </button>
            <button aria-label="Larger text (+)" onClick={() => bump(0.1)} className={`${btn} ${idle}`} title="Larger text (+)">
              <Type className="w-5 h-5" />+
            </button>
            <button aria-label="Blank screen (B)" onClick={() => setBlack(true)} className={`${btn} ${idle}`} title="Blank screen (B)">
              <EyeOff className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
      {laser && pos && <div data-testid="laser" className="laser-dot" style={{ left: pos.x, top: pos.y }} />}
      {black && (
        <div
          data-testid="blackout"
          role="button"
          aria-label="Blank screen — press any key or click to return"
          tabIndex={0}
          onClick={() => setBlack(false)}
          className="fixed inset-0 z-[2147483600] bg-black cursor-pointer"
        />
      )}
    </>
  );
}
