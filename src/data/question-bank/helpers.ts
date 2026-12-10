import type { BankQuestion } from "../question-bank";

type D = 1 | 2 | 3;
const counters = new Map<string, number>();
const nextId = (ch: string) => {
  const n = (counters.get(ch) ?? 0) + 1;
  counters.set(ch, n);
  return `${ch}-q${n}`;
};

/** MCQ: `ans` is the 0-based index of the correct option in `opts` (the stored answer is the option text). */
export function mcq(chapterId: string, difficulty: D, prompt: string, opts: [string, string, string, string], ans: 0 | 1 | 2 | 3, explanation: string): BankQuestion {
  return { id: nextId(chapterId), chapterId, type: "mcq", difficulty, prompt, options: [...opts], correctAnswer: opts[ans], explanation };
}

const AR = [
  "Both A and R are true and R is the correct explanation of A",
  "Both A and R are true but R is NOT the correct explanation of A",
  "A is true but R is false",
  "A is false but R is true",
] as const;
/** CBSE assertion–reason: `ans` 0..3 maps to the four standard options. */
export function ar(chapterId: string, difficulty: D, assertion: string, reason: string, ans: 0 | 1 | 2 | 3, explanation: string): BankQuestion {
  return { id: nextId(chapterId), chapterId, type: "assertion", difficulty, prompt: `Assertion (A): ${assertion}\nReason (R): ${reason}`, options: [...AR], correctAnswer: AR[ans], explanation };
}

/** Case/source-based item: a short passage plus one question. */
export function cs(chapterId: string, difficulty: D, passage: string, question: string, opts: [string, string, string, string], ans: 0 | 1 | 2 | 3, explanation: string): BankQuestion {
  return { id: nextId(chapterId), chapterId, type: "case", difficulty, prompt: `${passage}\n\n${question}`, options: [...opts], correctAnswer: opts[ans], explanation };
}
