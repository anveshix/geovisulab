import { describe, expect, it } from "vitest";
import { sanitizeQuestions, scoreAnswers } from "./quiz";
import { hashPassword, verifyPassword } from "./password";

const q = [{ id: "a", prompt: "p", options: ["x", "y"], correctAnswer: "x" }];

describe("quiz", () => {
  it("scores server-side and ignores unknown/forged answers", () => {
    expect(scoreAnswers(q, { a: "x", zzz: "x" })).toEqual({ score: 1, maxScore: 1 });
    expect(scoreAnswers(q, { a: "y" }).score).toBe(0);
    expect(scoreAnswers(q, null).score).toBe(0);
  });
  it("rejects malformed questions", () => {
    expect("error" in sanitizeQuestions([{ prompt: "p", options: ["x", "y"], correctAnswer: "z" }])).toBe(true);
    expect("error" in sanitizeQuestions([])).toBe(true);
    expect("questions" in sanitizeQuestions(q)).toBe(true);
  });
});

describe("password", () => {
  it("hashes and verifies", () => {
    const h = hashPassword("correct horse");
    expect(h).not.toContain("correct horse");
    expect(verifyPassword("correct horse", h)).toBe(true);
    expect(verifyPassword("wrong", h)).toBe(false);
  });
});
