import { XI_PHYSICAL } from "./lessons/xi-physical";
import { XI_INDIA } from "./lessons/xi-india";
import { XI_PRACTICAL } from "./lessons/xi-practical";
import { XII_HUMAN } from "./lessons/xii-human";
import { XII_INDIA } from "./lessons/xii-india";
import { XII_PRACTICAL } from "./lessons/xii-practical";

export interface Bi { en: string; hi: string }
export type LabKey = "earth_interior" | "heat_budget" | "practical" | "map_practice" | "globe" | "map";
export interface LessonStep {
  title: Bi;
  body: Bi;
  /** Studio model id (see studio-models.ts) shown beside the explanation. */
  model?: string;
  /** Existing app lab/view to jump to. */
  lab?: LabKey;
}
/**
 * One teachable unit per chapter. Structure mirrors how a very good teacher builds a lesson:
 * hook → one big idea → 3–4 explained steps (each with a picture/model) → traps → board-answer skeleton → memory hook.
 */
export interface LessonCapsule {
  chapterId: string;
  hook: Bi;
  bigIdea: Bi;
  steps: LessonStep[];
  traps: { wrong: string; right: string }[];
  boardAnswer: { q: string; marks: number; points: string[] };
  mnemonic?: Bi;
  draw?: string;
}

export const LESSON_CAPSULES: LessonCapsule[] = [...XI_PHYSICAL, ...XI_INDIA, ...XI_PRACTICAL, ...XII_HUMAN, ...XII_INDIA, ...XII_PRACTICAL];
export const getLesson = (chapterId: string) => LESSON_CAPSULES.find((l) => l.chapterId === chapterId) ?? null;
