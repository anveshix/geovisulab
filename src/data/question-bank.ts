import { XI_PHYSICAL_Q } from "./question-bank/xi-physical";
import { XI_INDIA_Q } from "./question-bank/xi-india";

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

export const QUESTION_BANK: BankQuestion[] = [...XI_PHYSICAL_Q, ...XI_INDIA_Q];
export const questionsFor = (chapterId: string) => QUESTION_BANK.filter((q) => q.chapterId === chapterId);
