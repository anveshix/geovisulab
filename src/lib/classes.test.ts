import { describe, expect, it } from "vitest";
import { buildResults, newClassCode, resultsToCsv } from "./classes";

const quiz = { id: "q1", title: "Rivers", questions: [
  { id: "a", prompt: "A?", options: ["x", "y"], correctAnswer: "x" },
  { id: "b", prompt: "B?", options: ["x", "y"], correctAnswer: "x" },
] } as never;
const att = (u: string, score: number, answers: object) => ({ id: u + score, userId: u, quizId: "q1", score, maxScore: 2, answers, completedAt: new Date() });

describe("class results", () => {
  const r = buildResults(
    [{ id: "s1", name: "=Evil", email: "e@x.in" }, { id: "s2", name: "Bo", email: "b@x.in" }, { id: "s3", name: "Cy", email: "c@x.in" }],
    [{ id: "z", classId: "c", quizId: "q1" }],
    new Map([["q1", quiz]]),
    [att("s1", 1, { a: "x", b: "y" }), att("s1", 2, { a: "x", b: "x" }), att("s2", 0, { a: "y", b: "y" }), att("other", 2, { a: "x", b: "x" }) as never],
  );
  it("takes best attempt, ignores non-members, marks non-attempts", () => {
    expect(r.students[0].results.q1).toMatchObject({ best: 2, attempts: 2 });
    expect(r.students[2].results.q1).toBeNull();
    expect(r.students[2].averagePct).toBeNull();
  });
  it("ranks most-missed from latest attempts", () => {
    expect(r.mostMissed[0].missPct).toBe(50);
  });
  it("CSV neutralises formulas and marks not attempted", () => {
    const csv = resultsToCsv(r);
    expect(csv).toContain("'=Evil");
    expect(csv).toContain("Not attempted");
  });
  it("class codes are 6 unambiguous chars", () => expect(newClassCode()).toMatch(/^[A-HJ-NP-Z2-9]{6}$/));
});
