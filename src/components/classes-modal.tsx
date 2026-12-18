"use client";

import { useEscape } from "@/hooks/use-escape";
import React, { useCallback, useEffect, useState } from "react";
import { X, Users, Download, Plus } from "lucide-react";
import { request } from "@/lib/api-client";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentUser: { id: string; role: string };
  quizzes: { id: string; title: string }[];
  onJoined?: () => void;
}

export default function ClassesModal({ isOpen, onClose, currentUser, quizzes, onJoined }: Props) {
  const isTeacher = currentUser.role === "teacher";
  const [classes, setClasses] = useState<any[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [results, setResults] = useState<any | null>(null);
  const [assignQuiz, setAssignQuiz] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    try {
      const d = await request<any>("/api/classes");
      setClasses(d.classes ?? []);
    } catch (e) {
      setMsg((e as Error).message);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => void load(), 0);
    return () => clearTimeout(t);
  }, [isOpen, load, currentUser.id]);

  useEscape(isOpen, onClose);
  if (!isOpen) return null;

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    setMsg(null);
    try {
      await fn();
      setMsg(ok);
      await load();
    } catch (e) {
      setMsg((e as Error).message);
    }
  };

  return (
    <div className="fixed inset-0 z-1100 bg-black/80 backdrop-blur-md flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="classes-title">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h2 id="classes-title" className="font-bold text-sm text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" /> {isTeacher ? "My Classes" : "Join a Class"}
          </h2>
          <button aria-label="Close" onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          {msg && <p role="status" data-testid="classes-msg" className="text-amber-300">{msg}</p>}

          {isTeacher ? (
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void run(() => request("/api/classes", { body: { name }, idempotencyKey: crypto.randomUUID() }), "Class created");
                setName("");
              }}
            >
              <input aria-label="Class name" required placeholder="e.g. 11-B Geography" value={name} onChange={(e) => setName(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100" />
              <button className="px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1"><Plus className="w-4 h-4" />Create class</button>
            </form>
          ) : (
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void run(async () => {
                  await request("/api/classes/join", { body: { code } });
                  onJoined?.();
                }, "Joined class");
                setCode("");
              }}
            >
              <input aria-label="Class code" required maxLength={6} placeholder="6-letter class code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 tracking-widest" />
              <button className="px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold">Join</button>
            </form>
          )}

          {classes.length === 0 && <p className="text-slate-500">{isTeacher ? "No classes yet." : "You haven't joined any class yet."}</p>}

          {classes.map((c) => (
            <div key={c.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 space-y-2" data-testid="class-card">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm text-white">{c.name}</h3>
                <span className="text-slate-400">
                  {isTeacher && <>Code: <b data-testid="class-code" className="text-emerald-400 tracking-widest">{c.code}</b> · </>}
                  {c.memberCount} student{c.memberCount === 1 ? "" : "s"}
                </span>
              </div>
              <p className="text-slate-400">Assigned quizzes: {c.assignments.length === 0 ? "none" : c.assignments.map((a: any) => quizzes.find((q) => q.id === a.quizId)?.title ?? a.quizId).join(", ")}</p>
              {isTeacher && (
                <div className="flex flex-wrap gap-2 items-center">
                  <select aria-label="Quiz to assign" value={assignQuiz[c.id] ?? ""} onChange={(e) => setAssignQuiz((s) => ({ ...s, [c.id]: e.target.value }))}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100">
                    <option value="">Choose quiz…</option>
                    {quizzes.map((q) => <option key={q.id} value={q.id}>{q.title}</option>)}
                  </select>
                  <button disabled={!assignQuiz[c.id]} onClick={() => run(() => request(`/api/classes/${c.id}/assign`, { body: { quizId: assignQuiz[c.id] } }), "Quiz assigned")}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white disabled:opacity-40">Assign</button>
                  <button onClick={() => run(async () => setResults(await request(`/api/classes/${c.id}/results`)), "Results loaded")}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white">View results</button>
                  <a href={`/api/classes/${c.id}/results?format=csv`} download className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center gap-1">
                    <Download className="w-3.5 h-3.5" />CSV
                  </a>
                </div>
              )}
            </div>
          ))}

          {isTeacher && results && (
            <div data-testid="results" className="rounded-xl border border-slate-800 p-3 space-y-3 overflow-x-auto">
              <h3 className="font-bold text-sm text-white">Results — {results.class.name}</h3>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400">
                    <th className="pr-3 py-1">Student</th>
                    {results.assignments.map((a: any) => <th key={a.quizId} className="pr-3">{a.title} (/{a.maxScore})</th>)}
                    <th>Avg %</th>
                  </tr>
                </thead>
                <tbody>
                  {results.students.map((s: any) => (
                    <tr key={s.id} className="border-t border-slate-800 text-slate-200">
                      <td className="pr-3 py-1">{s.name}</td>
                      {results.assignments.map((a: any) => <td key={a.quizId}>{s.results[a.quizId] ? s.results[a.quizId].best : "—"}</td>)}
                      <td>{s.averagePct ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {results.mostMissed.length > 0 && (
                <div>
                  <h4 className="font-semibold text-slate-300 mb-1">Most-missed questions</h4>
                  <ul className="list-disc pl-5 text-slate-300">
                    {results.mostMissed.map((m: any) => <li key={m.quizId + m.questionId}>{m.missPct}% missed — {m.prompt}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
