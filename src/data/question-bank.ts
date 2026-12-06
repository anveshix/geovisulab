import { XI_PHYSICAL_Q } from "./question-bank/xi-physical";
import { XI_INDIA_Q } from "./question-bank/xi-india";
import { XI_PRACTICAL_Q } from "./question-bank/xi-practical";
import { XII_HUMAN_Q } from "./question-bank/xii-human";
import { XII_INDIA_Q } from "./question-bank/xii-india";
import { XII_PRACTICAL_Q } from "./question-bank/xii-practical";

export interface BankQuestion {
  id: string;
  chapterId: string;
  type: "mcq" | "assertion" | "case";
  /** 1 = recall, 2 = understand/apply, 3 = analyse (HOTS). */
  difficulty: 1 | 2 | 3;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const QUESTION_BANK: BankQuestion[] = [...XI_PHYSICAL_Q, ...XI_INDIA_Q, ...XI_PRACTICAL_Q, ...XII_HUMAN_Q, ...XII_INDIA_Q, ...XII_PRACTICAL_Q];
export const questionsFor = (chapterId: string) => QUESTION_BANK.filter((q) => q.chapterId === chapterId);
