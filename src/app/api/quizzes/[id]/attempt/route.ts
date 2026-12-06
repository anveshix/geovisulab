import { NextResponse } from "next/server";
import { store } from "@/db/store";
import { requireUser } from "@/lib/auth";
import { scoreAnswers, type QuizQuestion } from "@/lib/quiz";
import { withIdempotency } from "@/lib/idempotency";

export const dynamic = "force-dynamic";

/**
 * `POST /api/quizzes/[id]/attempt` — body `{ answers: { [questionId]: option }, timeSpentSeconds? }`.
 * The score is computed here from the stored quiz; any client-sent `score`/`maxScore` is ignored.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const auth = await requireUser(req);
  if (auth.res) return auth.res;
  const userId = auth.user.id;
  return withIdempotency(req, { userId, scope: "quiz_attempt" }, async (body) => {
    try {
      const quiz = await store.findQuiz(id);
      if (!quiz) return NextResponse.json({ success: false, error: "Quiz not found" }, { status: 404 });
      if (!quiz.isOfficial && quiz.userId !== userId) {
        const classes = await store.listClassesForStudent(userId);
        const lists = await Promise.all(classes.map((c) => store.listAssignments(c.id)));
        if (!lists.flat().some((a) => a.quizId === id)) {
          return NextResponse.json({ success: false, error: "Quiz not available to you" }, { status: 403 });
        }
      }
      const questions = Array.isArray(quiz.questions) ? (quiz.questions as QuizQuestion[]) : [];
      const { score, maxScore } = scoreAnswers(questions, body?.answers);
      if (maxScore <= 0) return NextResponse.json({ success: false, error: "Quiz has no questions" }, { status: 400 });
      const t = Number(body?.timeSpentSeconds);
      const attempt = await store.recordAttempt({
        id: `attempt-${id}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        userId,
        quizId: id,
        score,
        maxScore,
        answers: body?.answers ?? null,
        timeSpentSeconds: Number.isFinite(t) && t >= 0 ? Math.min(t, 86_400) : 0,
      });
      return NextResponse.json({ success: true, attempt }, { status: 201 });
    } catch (error) {
      console.error(`POST /api/quizzes/${id}/attempt error:`, error);
      return NextResponse.json({ success: false, error: "Failed to record attempt" }, { status: 500 });
    }
  });
}
