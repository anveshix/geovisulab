import { NextResponse } from "next/server";
import { store } from "@/db/store";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Teacher assigns a quiz to their class: `{ quizId, dueAt? }`. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const auth = await requireUser(req, "teacher");
  if (auth.res) return auth.res;
  const cls = await store.findClass(id);
  if (!cls || cls.teacherId !== auth.user.id) return NextResponse.json({ success: false, error: "Class not found" }, { status: 404 });
  const body = await req.json().catch(() => ({}));
  const quiz = await store.findQuiz(String(body?.quizId ?? ""));
  if (!quiz || !(quiz.isOfficial || quiz.userId === auth.user.id))
    return NextResponse.json({ success: false, error: "Quiz not found" }, { status: 404 });
  const due = body?.dueAt ? new Date(body.dueAt) : null;
  if (due && Number.isNaN(+due)) return NextResponse.json({ success: false, error: "Invalid dueAt" }, { status: 400 });
  const assignment = await store.assignQuiz({ id: `asg-${id}-${quiz.id}`, classId: id, quizId: quiz.id, dueAt: due });
  return NextResponse.json({ success: true, assignment }, { status: 201 });
}
