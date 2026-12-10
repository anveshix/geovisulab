import { randomInt } from "node:crypto";
import type { AssignmentRow, QuizAttemptRow, QuizRow, UserRow } from "@/db/store";
import type { QuizQuestion } from "@/lib/quiz";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
export const newClassCode = () => Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

export interface ResultsReport {
  assignments: { quizId: string; title: string; maxScore: number }[];
  students: {
    id: string;
    name: string;
    email: string;
    results: Record<string, { best: number; attempts: number; lastAt: string | null } | null>;
    averagePct: number | null;
  }[];
  mostMissed: { quizId: string; questionId: string; prompt: string; missPct: number; answered: number }[];
}

export function buildResults(
  members: Pick<UserRow, "id" | "name" | "email">[],
  assignments: AssignmentRow[],
  quizzes: Map<string, QuizRow>,
  attempts: QuizAttemptRow[],
): ResultsReport {
  const assigned = assignments.filter((a) => quizzes.has(a.quizId));
  const memberIds = new Set(members.map((m) => m.id));
  const mine = attempts.filter((a) => a.userId && memberIds.has(a.userId));

  const report: ResultsReport = {
    assignments: assigned.map((a) => {
      const q = quizzes.get(a.quizId)!;
      return { quizId: a.quizId, title: q.title, maxScore: Array.isArray(q.questions) ? q.questions.length : 0 };
    }),
    students: [],
    mostMissed: [],
  };

  for (const m of members) {
    const results: ResultsReport["students"][number]["results"] = {};
    const pcts: number[] = [];
    for (const a of assigned) {
      const tries = mine.filter((t) => t.userId === m.id && t.quizId === a.quizId);
      if (tries.length === 0) {
        results[a.quizId] = null;
        continue;
      }
      const best = tries.reduce((x, t) => (t.score / t.maxScore > x.score / x.maxScore ? t : x));
      const last = tries.map((t) => +new Date(t.completedAt ?? 0)).reduce((x, y) => Math.max(x, y), 0);
      results[a.quizId] = { best: best.score, attempts: tries.length, lastAt: last ? new Date(last).toISOString() : null };
      pcts.push((best.score / best.maxScore) * 100);
    }
    report.students.push({
      ...m,
      results,
      averagePct: pcts.length ? Math.round(pcts.reduce((x, y) => x + y, 0) / pcts.length) : null,
    });
  }

  // Most-missed questions, from each student's latest attempt per quiz.
  for (const a of assigned) {
    const questions = (quizzes.get(a.quizId)!.questions ?? []) as QuizQuestion[];
    const latest = new Map<string, QuizAttemptRow>();
    for (const t of mine.filter((t) => t.quizId === a.quizId && t.userId)) {
      const cur = latest.get(t.userId!);
      if (!cur || +new Date(t.completedAt ?? 0) >= +new Date(cur.completedAt ?? 0)) latest.set(t.userId!, t);
    }
    for (const q of questions) {
      let answered = 0;
      let wrong = 0;
      for (const t of latest.values()) {
        const ans = (t.answers as Record<string, unknown> | null)?.[q.id];
        answered += 1;
        if (ans !== q.correctAnswer) wrong += 1;
      }
      if (answered > 0 && wrong > 0)
        report.mostMissed.push({ quizId: a.quizId, questionId: q.id, prompt: q.prompt, missPct: Math.round((wrong / answered) * 100), answered });
    }
  }
  report.mostMissed.sort((x, y) => y.missPct - x.missPct);
  report.mostMissed = report.mostMissed.slice(0, 10);
  return report;
}

const csvCell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // neutralise spreadsheet formula injection
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function resultsToCsv(r: ResultsReport): string {
  const head = ["Student", "Email", ...r.assignments.map((a) => `${a.title} (/${a.maxScore})`), "Average %"];
  const rows = r.students.map((s) => [
    s.name,
    s.email,
    ...r.assignments.map((a) => (s.results[a.quizId] ? s.results[a.quizId]!.best : "Not attempted")),
    s.averagePct ?? "",
  ]);
  return [head, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
}
