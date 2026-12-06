import { describe, expect, it } from "vitest";
import { CBSE_CURRICULUM_REGISTRY } from "./cbse-curriculum-registry";
import { LESSON_CAPSULES } from "./lessons";
import { QUESTION_BANK } from "./question-bank";
import { STUDIO_MODELS } from "./studio-models";
import { computeRows } from "../../scripts/coverage-report";

const ids = new Set(CBSE_CURRICULUM_REGISTRY.map((t) => t.id));

describe("content integrity", () => {
  it("capsules reference real chapters, once each, with both languages", () => {
    const seen = new Set<string>();
    for (const l of LESSON_CAPSULES) {
      expect(ids.has(l.chapterId), l.chapterId).toBe(true);
      expect(seen.has(l.chapterId), `dup ${l.chapterId}`).toBe(false);
      seen.add(l.chapterId);
      for (const b of [l.hook, l.bigIdea, ...l.steps.flatMap((s) => [s.title, s.body])]) { expect(b.en.length).toBeGreaterThan(5); expect(b.hi.length).toBeGreaterThan(5); }
      expect(l.steps.length).toBeGreaterThanOrEqual(2);
      for (const s of l.steps) if (s.model) expect(STUDIO_MODELS.some((m) => m.id === s.model), `model ${s.model}`).toBe(true);
    }
  });
  it("questions are well-formed: unique ids, answer is one of the options, 4 options", () => {
    const u = new Set<string>();
    for (const q of QUESTION_BANK) {
      expect(ids.has(q.chapterId), q.id).toBe(true);
      expect(u.has(q.id), `dup ${q.id}`).toBe(false); u.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size, q.id).toBe(4);
      expect(q.options).toContain(q.correctAnswer);
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
  it("coverage ratchet: overall score never drops below the committed floor", () => {
    const rows = computeRows();
    const avg = rows.reduce((a, r) => a + r.score, 0) / rows.length;
    expect(avg).toBeGreaterThanOrEqual(40);
  });
});
