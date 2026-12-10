export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  [k: string]: unknown;
}

/** Validates teacher-authored questions; returns a cleaned list or an error message. */
export function sanitizeQuestions(input: unknown): { questions: QuizQuestion[] } | { error: string } {
  if (!Array.isArray(input) || input.length === 0) return { error: "At least one question is required" };
  if (input.length > 100) return { error: "A quiz can have at most 100 questions" };
  const seen = new Set<string>();
  const out: QuizQuestion[] = [];
  for (const [i, raw] of input.entries()) {
    const q = raw as Record<string, unknown>;
    const prompt = typeof q?.prompt === "string" ? q.prompt.trim().slice(0, 1000) : "";
    const options = Array.isArray(q?.options) ? q.options.map((o) => String(o).trim().slice(0, 300)) : [];
    const correctAnswer = typeof q?.correctAnswer === "string" ? q.correctAnswer.trim() : "";
    if (!prompt) return { error: `Question ${i + 1}: prompt is required` };
    if (options.length < 2 || options.length > 6 || options.some((o) => !o) || new Set(options).size !== options.length)
      return { error: `Question ${i + 1}: provide 2–6 distinct non-empty options` };
    if (!options.includes(correctAnswer)) return { error: `Question ${i + 1}: correctAnswer must be one of the options` };
    let id = typeof q.id === "string" && q.id ? q.id.slice(0, 64) : `q${i + 1}`;
    if (seen.has(id)) id = `${id}_${i}`;
    seen.add(id);
    out.push({ ...q, id, prompt, options, correctAnswer });
  }
  return { questions: out };
}

/** Server-side scoring: one point per question whose submitted answer equals the stored correct answer. */
export function scoreAnswers(questions: QuizQuestion[], answers: unknown) {
  const given = answers && typeof answers === "object" ? (answers as Record<string, unknown>) : {};
  const score = questions.reduce((n, q) => n + (given[q.id] === q.correctAnswer ? 1 : 0), 0);
  return { score, maxScore: questions.length };
}
