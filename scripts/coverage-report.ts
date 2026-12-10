/** Computes an honest per-chapter asset matrix from the actual data files. `npm run coverage` writes docs/CHAPTER_COVERAGE.md */
import fs from "node:fs";
import { CBSE_CURRICULUM_REGISTRY as REG } from "../src/data/cbse-curriculum-registry";
import { NCERT_CONCEPT_EXPLANATIONS as CONCEPTS } from "../src/data/ncert-concept-explanations";
import { CHARACTERISTICS_DEEP_DIVE_REGISTRY as DEEP } from "../src/data/ncert-characteristics-deep-dive";
import { CBSE_MAP_PRACTICE_ITEMS as MAPITEMS } from "../src/data/cbse-map-practice-data";
import { DEMO_QUIZZES } from "../src/data/demo-content";
import { LESSON_CAPSULES } from "../src/data/lessons";
import { QUESTION_BANK } from "../src/data/question-bank";
import { STUDIO_MODELS } from "../src/data/studio-models";

export interface ChapterRow {
  id: string; cls: string; book: string; ch: number; title: string;
  concepts: number; deepDives: number; mapItems: number; questions: number; hasCapsule: boolean; models: string[]; labs: string[]; score: number; gaps: string[];
}

const BOOK_KEY: Record<string, string> = { "c11-phys": "Fundamentals of Physical Geography", "c11-ind": "India: Physical Environment", "c11-prac": "Practical Work", "c12-hum": "Fundamentals of Human Geography", "c12-ind": "India: People and Economy", "c12-prac": "Practical Work" };
// Interactive labs that genuinely exist in src/components (verified by hand, listed here so the report cannot over-claim)
const LABS: Record<string, string[]> = {
  "c11-phys-ch3": ["Earth Interior & seismic waves"], "c11-phys-ch8": ["Insolation & heat budget"], "c11-phys-ch9": ["Insolation › winds tab"],
  "c11-prac-ch1-2": ["Practical lab › scale"], "c11-prac-ch3": ["Practical lab › time"], "c11-prac-ch4": ["Practical lab › projections"], "c11-prac-ch5": ["Practical lab › contours"],
  "c12-prac-ch1-2": ["Practical lab › statistics/thematic"], "c12-prac-ch6": ["Practical lab › GIS buffer"],
  "c11-phys-ch4": ["Globe: tectonic plates"], "c11-ind-ch2": ["Elevation profile"], "c11-ind-ch3": ["Map: rivers layer"], "c11-ind-ch6": ["Map: soils layer"], "c11-phys-ch13": ["Globe: ocean currents"], "c11-phys-ch11": ["Map: climate zones"],
};

export function computeRows(): ChapterRow[] {
  return REG.map((t) => {
    const prefix = t.id.replace(/-ch[\d-]+$/, "");
    const book = BOOK_KEY[prefix] ?? t.book;
    const concepts = Object.values(CONCEPTS).filter((c) => c.ncertBook.startsWith(book.split(":")[0].slice(0, 12)) && c.chapterNumber === t.chapterNumber && (prefix.includes("prac") ? c.ncertBook.includes("Practical") : true)).length;
    const deepDives = Object.values(DEEP).filter((c) => c.ncertBook.startsWith(book.split(":")[0].slice(0, 12)) && c.chapterNumber === t.chapterNumber).length;
    const mapItems = MAPITEMS.filter((m) => m.ncertChapter.includes(`Ch ${t.chapterNumber}`) && m.ncertChapter.includes(t.classGrade === "11" ? "Class 11" : "Class 12") && m.ncertChapter.toLowerCase().includes(t.book.split(" ")[0].toLowerCase().slice(0, 5))).length || t.mapWork.items.length;
    const questions = QUESTION_BANK.filter((q) => q.chapterId === t.id).length + DEMO_QUIZZES.reduce((n, q) => n + ((q as { chapterRef?: string }).chapterRef?.includes(`Ch ${t.chapterNumber}`) ? 0 : 0), 0);
    const hasCapsule = LESSON_CAPSULES.some((l) => l.chapterId === t.id);
    const models = STUDIO_MODELS.filter((m) => m.chapters.includes(t.id)).map((m) => m.title);
    const labs = LABS[t.id] ?? [];
    const gaps: string[] = [];
    if (concepts < 2) gaps.push("concept explanations");
    if (deepDives < 1) gaps.push("deep-dive");
    if (questions < 8) gaps.push(`question bank (${questions}/8)`);
    if (!hasCapsule) gaps.push("lesson capsule");
    if (models.length + labs.length === 0) gaps.push("interactive visual");
    const score = Math.round(((concepts >= 2 ? 1 : 0) + (deepDives >= 1 ? 1 : 0) + Math.min(questions / 8, 1) + (hasCapsule ? 1 : 0) + (models.length + labs.length > 0 ? 1 : 0)) / 5 * 100);
    return { id: t.id, cls: t.classGrade, book: t.book, ch: t.chapterNumber, title: t.chapterTitle, concepts, deepDives, mapItems, questions, hasCapsule, models, labs, score, gaps };
  });
}

if (process.argv[1]?.endsWith("coverage-report.ts")) {
  const rows = computeRows();
  const avg = Math.round(rows.reduce((a, r) => a + r.score, 0) / rows.length);
  let md = `# Chapter Coverage — generated, do not hand-edit\n\nRun \`npm run coverage\`. Score per chapter = concepts(≥2) + deep-dive(≥1) + question bank(≥8) + lesson capsule + interactive visual/lab, each 20%.\n\n**Overall: ${avg}%** across ${rows.length} chapters.\n\n`;
  md += `| Class | Book | Ch | Title | Concepts | Deep-dives | Map items | Questions | Capsule | Visuals/Labs | Score | Gaps |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n`;
  for (const r of rows) md += `| ${r.cls} | ${r.book} | ${r.ch} | ${r.title} | ${r.concepts} | ${r.deepDives} | ${r.mapItems} | ${r.questions} | ${r.hasCapsule ? "✓" : "—"} | ${[...r.models, ...r.labs].join("; ") || "—"} | ${r.score}% | ${r.gaps.join(", ") || "—"} |\n`;
  fs.writeFileSync("docs/CHAPTER_COVERAGE.md", md);
  console.log(md.split("\n").slice(0, 6).join("\n"));
  for (const r of rows) console.log(r.id.padEnd(16), String(r.score).padStart(3) + "%", "c" + r.concepts, "d" + r.deepDives, "m" + r.mapItems, "q" + r.questions, r.hasCapsule ? "cap" : "---", r.gaps.join(","));
}
