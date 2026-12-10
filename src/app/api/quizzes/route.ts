import { NextResponse } from "next/server";
import { store } from "@/db/store";
import { requireUser } from "@/lib/auth";
import { sanitizeQuestions } from "@/lib/quiz";
import { withIdempotency } from "@/lib/idempotency";

export const dynamic = "force-dynamic";

/**
 * `GET /api/quizzes?userId=...` — official quizzes plus quizzes authored by that user (teacher role).
 * Official quizzes carry `isOfficial: true` and are visible to everyone.
 */
export async function GET(req: Request) {
  const auth = await requireUser(req);
  if (auth.res) return auth.res;
  const userId = auth.user.id;
  try {
    const quizzes = await store.listQuizzes(userId);
    return NextResponse.json({ success: true, total: quizzes.length, quizzes });
  } catch (error) {
    console.error("GET /api/quizzes error:", error);
    return NextResponse.json({ success: false, error: "Failed to load quizzes", quizzes: [] }, { status: 500 });
  }
}

/**
 * `POST /api/quizzes` — author a practice quiz. Body: `{ ...quizData, userId }`.
 * Response `{ success, quiz }` is read by handleCreateQuiz in page.tsx.
 */
export async function POST(req: Request) {
  const auth = await requireUser(req, "teacher");
  if (auth.res) return auth.res;
  const userId = auth.user.id;
  return withIdempotency(
    req,
    { userId, scope: "create_quiz" },
    async (body) => {
      try {
        if (!body?.title) {
          return NextResponse.json({ success: false, error: "title is required" }, { status: 400 });
        }
        const checked = sanitizeQuestions(body.questions);
        if ("error" in checked) {
          return NextResponse.json({ success: false, error: checked.error }, { status: 400 });
        }
        const quiz = await store.createQuiz({
          id: String(`quiz-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`),
          userId,
          title: String(body.title).slice(0, 200),
          description: String(body.description ?? "").slice(0, 2000),
          classGrade: String(body.classGrade ?? "11"),
          chapterRef: String(body.chapterRef ?? "Unassigned"),
          difficulty: ["easy", "medium", "hard"].includes(body.difficulty) ? String(body.difficulty) : "medium",
          questions: checked.questions,
          // Authored quizzes are never marked official by the client; only seeded content is.
          isOfficial: false,
        });
        return NextResponse.json({ success: true, quiz }, { status: 201 });
      } catch (error) {
        console.error("POST /api/quizzes error:", error);
        return NextResponse.json({ success: false, error: "Failed to create quiz" }, { status: 500 });
      }
    }
  );
}
