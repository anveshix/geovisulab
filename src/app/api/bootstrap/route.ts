import { NextResponse } from "next/server";
import { store } from "@/db/store";
import { requireUser } from "@/lib/auth";
import { seedOfficialContent } from "@/db/seed-official";

export const dynamic = "force-dynamic";

/**
 * Single-trip initial loader, documented in docs/geography-testing-report.md and called by
 * `src/app/page.tsx` as `GET /api/bootstrap?userId=...`.
 * Contract consumed by the frontend: `{ success, annotations, quizzes, progress, bookmarks }`
 * where `progress` is an ARRAY (page.tsx builds a map keyed by syllabusTopicId).
 */
export async function GET(req: Request) {
  const auth = await requireUser(req);
  if (auth.res) return auth.res;
  const userId = auth.user.id;
  try {
    await seedOfficialContent();
    const [annotations, quizzes, progress, bookmarks] = await Promise.all([
      store.listAnnotations(userId),
      store.listQuizzes(userId),
      store.listProgress(userId),
      store.listBookmarks(userId),
    ]);
    // Quizzes a teacher assigned to this student's classes (authored by someone else).
    const known = new Set(quizzes.map((q) => q.id));
    const assigned = [];
    if (auth.user.role === "student") {
      for (const c of await store.listClassesForStudent(userId)) {
        for (const a of await store.listAssignments(c.id)) {
          if (known.has(a.quizId)) continue;
          const q = await store.findQuiz(a.quizId);
          if (q) {
            known.add(q.id);
            assigned.push({ ...q, assignedClassId: c.id, dueAt: a.dueAt ?? null });
          }
        }
      }
    }
    return NextResponse.json({
      success: true,
      user: {
        id: auth.user.id,
        name: auth.user.name,
        email: auth.user.email,
        role: auth.user.role,
        classGrade: auth.user.classGrade,
        schoolName: auth.user.schoolName,
      },
      annotations,
      quizzes: [...assigned, ...quizzes],
      progress,
      bookmarks,
    });
  } catch (error) {
    console.error("GET /api/bootstrap error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to bootstrap session data", annotations: [], quizzes: [], progress: [], bookmarks: [] },
      { status: 500 }
    );
  }
}
