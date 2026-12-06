"use client";
import React, { useEffect, useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { getLesson, type LabKey } from "@/data/lessons";
import { questionsFor } from "@/data/question-bank";
import { StudioModel } from "@/components/studio";
import { Chips, type Lang } from "@/components/studio/common";

interface Props { chapterId: string; chapterTitle: string; lang: Lang; onClose: () => void; onOpenLab?: (k: LabKey) => void }

export default function LessonPlayer({ chapterId, chapterTitle, lang, onClose, onOpenLab }: Props) {
  const lesson = getLesson(chapterId);
  const quiz = useMemo(() => questionsFor(chapterId).filter((q) => q.type === "mcq").slice(0, 3), [chapterId]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const L = (b: { en: string; hi: string }) => (lang === "hi" ? b.hi : b.en);

  type Slide = { key: string; label: string; body: React.ReactNode };
  const slides: Slide[] = useMemo(() => {
    if (!lesson) return [];
    const s: Slide[] = [];
    s.push({ key: "hook", label: lang === "hi" ? "शुरुआत" : "Hook", body: <Big>{L(lesson.hook)}</Big> });
    s.push({ key: "idea", label: lang === "hi" ? "मुख्य विचार" : "Big idea", body: <Big accent>{L(lesson.bigIdea)}</Big> });
    lesson.steps.forEach((st, n) => s.push({
      key: `step${n}`, label: `${n + 1}. ${L(st.title)}`,
      body: (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-emerald-300">{L(st.title)}</h3>
          <p className="text-xl leading-relaxed text-slate-100 whitespace-pre-line">{L(st.body)}</p>
          {st.model && <StudioModel id={st.model} lang={lang} />}
          {st.lab && onOpenLab && <button onClick={() => onOpenLab(st.lab!)} className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold">{lang === "hi" ? "लैब खोलें" : "Open lab"}: {st.lab}</button>}
        </div>
      ),
    }));
    s.push({ key: "traps", label: lang === "hi" ? "आम गलतियाँ" : "Common traps", body: (
      <ul className="space-y-3">{lesson.traps.map((tr, n) => (
        <li key={n} className="text-lg rounded-xl border border-slate-700 bg-slate-900 p-3"><span className="text-rose-400 font-bold">✗ </span>{tr.wrong}<br /><span className="text-emerald-400 font-bold">✓ </span>{tr.right}</li>))}</ul>) });
    s.push({ key: "board", label: lang === "hi" ? "बोर्ड उत्तर" : "Board answer", body: (
      <div className="space-y-3"><h3 className="text-xl font-bold text-amber-300">{lesson.boardAnswer.q} <span className="text-slate-400 text-base">({lesson.boardAnswer.marks} {lang === "hi" ? "अंक" : "marks"})</span></h3>
        <ol className="list-decimal pl-6 space-y-1 text-lg text-slate-100">{lesson.boardAnswer.points.map((p, n) => <li key={n}>{p}</li>)}</ol>
        {lesson.mnemonic && <p className="text-lg text-emerald-300">💡 {L(lesson.mnemonic)}</p>}
        {lesson.draw && <p className="text-sm text-slate-400">✏️ {lesson.draw}</p>}</div>) });
    if (quiz.length) s.push({ key: "check", label: lang === "hi" ? "त्वरित जाँच" : "Quick check", body: (
      <div className="space-y-5">{quiz.map((q) => {
        const sel = picked[q.id];
        return (<div key={q.id} className="space-y-2"><p className="text-lg font-semibold text-slate-100">{q.prompt}</p>
          <div className="grid grid-cols-2 gap-2">{q.options.map((o) => {
            const ok = o === q.correctAnswer;
            return <button key={o} onClick={() => setPicked((p) => ({ ...p, [q.id]: o }))} data-testid="qc-option"
              className={`text-left p-2 rounded-xl border text-base ${sel ? (ok ? "border-emerald-400 bg-emerald-500/20" : sel === o ? "border-rose-400 bg-rose-500/20" : "border-slate-700") : "border-slate-600 hover:bg-slate-800"}`}>{o}</button>; })}</div>
          {sel && <p className="text-sm text-slate-300">{q.explanation}</p>}</div>); })}</div>) });
    return s;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson, lang, picked, quiz]);

  const go = (d: number) => setI((x) => Math.max(0, Math.min(slides.length - 1, x + d)));
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      else if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(1); }
      else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(-1); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length, onClose]);

  if (!lesson) return null;
  const cur = slides[i];
  return (
    <div role="dialog" aria-label="Lesson player" aria-modal="true" className="fixed inset-0 z-[1500] bg-slate-950 text-slate-100 flex flex-col" data-testid="lesson-player">
      <header className="flex items-center gap-3 px-5 py-3 border-b border-slate-800">
        <h2 className="text-lg font-bold flex-1 truncate">{chapterTitle}</h2>
        <span className="text-sm text-slate-400">{i + 1} / {slides.length}</span>
        <button onClick={onClose} aria-label="Close lesson" className="p-2 rounded-lg hover:bg-slate-800 min-h-11 min-w-11"><X className="w-5 h-5" /></button>
      </header>
      <div className="px-5 pt-3 overflow-x-auto"><Chips<string> value={cur.key} onChange={(k) => setI(slides.findIndex((s) => s.key === k))} options={slides.map((s) => ({ id: s.key, label: s.label }))} /></div>
      <main className="flex-1 overflow-y-auto px-8 py-6 max-w-5xl w-full mx-auto">{cur.body}</main>
      <footer className="flex justify-between px-5 py-3 border-t border-slate-800">
        <button onClick={() => go(-1)} disabled={i === 0} className="flex items-center gap-1 px-5 py-2 rounded-xl bg-slate-800 disabled:opacity-30 min-h-11"><ChevronLeft className="w-5 h-5" />{lang === "hi" ? "पीछे" : "Back"}</button>
        <button onClick={() => (i === slides.length - 1 ? onClose() : go(1))} className="flex items-center gap-1 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold min-h-11">{i === slides.length - 1 ? (lang === "hi" ? "समाप्त" : "Finish") : (lang === "hi" ? "आगे" : "Next")}<ChevronRight className="w-5 h-5" /></button>
      </footer>
    </div>
  );
}
function Big({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return <div className="min-h-[40vh] flex items-center"><p className={`text-3xl md:text-4xl leading-snug font-semibold ${accent ? "text-emerald-300" : "text-slate-100"}`}>{children}</p></div>;
}
