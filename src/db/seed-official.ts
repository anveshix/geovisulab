import { store } from "./store";
import { QUESTION_BANK } from "@/data/question-bank";
import { CBSE_CURRICULUM_REGISTRY } from "@/data/cbse-curriculum-registry";

let done: Promise<void> | null = null;

/** Idempotently publish one official practice quiz per chapter that has a full question set. Safe to call on every request. */
export function seedOfficialContent(): Promise<void> {
  done ??= (async () => {
    for (const t of CBSE_CURRICULUM_REGISTRY) {
      const qs = QUESTION_BANK.filter((q) => q.chapterId === t.id);
      if (qs.length < 8) continue;
      const id = `official-${t.id}`;
      if (await store.findQuiz(id)) continue;
      await store.createQuiz({
        id,
        userId: null,
        title: `Ch ${t.chapterNumber}: ${t.chapterTitle} — Practice Set`,
        description: `${qs.length} questions (MCQ, assertion-reason, case-based) with explanations.`,
        classGrade: t.classGrade,
        chapterRef: `${t.book} · Ch ${t.chapterNumber}`,
        difficulty: "mixed",
        isOfficial: true,
        questions: qs.map(({ id: qid, prompt, options, correctAnswer, explanation }) => ({ id: qid, prompt, options, correctAnswer, explanation })),
      });
    }
  })().catch((e) => { done = null; throw e; });
  return done;
}
