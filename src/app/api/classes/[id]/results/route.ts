import { NextResponse } from "next/server";
import { store, type QuizRow } from "@/db/store";
import { requireUser } from "@/lib/auth";
import { buildResults, resultsToCsv } from "@/lib/classes";

export const dynamic = "force-dynamic";

/** Teacher-only class results. `?format=csv` downloads a gradebook. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const auth = await requireUser(req, "teacher");
  if (auth.res) return auth.res;
  const cls = await store.findClass(id);
  if (!cls || cls.teacherId !== auth.user.id) return NextResponse.json({ success: false, error: "Class not found" }, { status: 404 });

  const [members, assignments] = await Promise.all([store.listClassMembers(id), store.listAssignments(id)]);
  const quizzes = new Map<string, QuizRow>();
  for (const a of assignments) {
    const q = await store.findQuiz(a.quizId);
    if (q) quizzes.set(q.id, q);
  }
  const attempts = await store.listAttemptsForQuizzes([...quizzes.keys()]);
  const report = buildResults(members.map(({ id, name, email }) => ({ id, name, email })), assignments, quizzes, attempts);

  if (new URL(req.url).searchParams.get("format") === "csv") {
    return new NextResponse(resultsToCsv(report), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${cls.name.replace(/[^\w-]+/g, "_")}-results.csv"`,
      },
    });
  }
  return NextResponse.json({ success: true, class: { id: cls.id, name: cls.name, code: cls.code }, ...report });
}
