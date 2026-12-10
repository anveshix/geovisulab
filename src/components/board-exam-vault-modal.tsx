"use client";

import React, { useState } from "react";
import {
  FileText,
  Award,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  PenTool,
  X,
  Search,
  Copy,
  Check,
  Sparkles,
  HelpCircle,
  BookOpen,
} from "lucide-react";
import { CBSE_SOLVED_BOARD_VAULT, BoardQuestionItem } from "@/data/cbse-solved-board-vault";

interface BoardExamVaultModalProps {
  onClose: () => void;
  lang?: "en" | "hi";
}

export default function BoardExamVaultModal({
  onClose,
  lang = "en",
}: BoardExamVaultModalProps) {
  const [selectedGrade, setSelectedGrade] = useState<"all" | "11" | "12">("all");
  const [selectedMarks, setSelectedMarks] = useState<"all" | 1 | 3 | 5>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState<BoardQuestionItem>(
    CBSE_SOLVED_BOARD_VAULT[0]
  );

  // Interactive MCQ test state
  const [selectedMcqOption, setSelectedMcqOption] = useState<number | null>(null);
  const [isMcqAnswerRevealed, setIsMcqAnswerRevealed] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const filteredQuestions = CBSE_SOLVED_BOARD_VAULT.filter((q) => {
    const matchesGrade = selectedGrade === "all" || q.classGrade === selectedGrade;
    const matchesMarks = selectedMarks === "all" || q.marks === selectedMarks;
    const matchesSearch =
      searchQuery === "" ||
      q.questionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.questionHi.includes(searchQuery) ||
      q.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGrade && matchesMarks && matchesSearch;
  });

  const handleSelectQuestion = (q: BoardQuestionItem) => {
    setSelectedQuestion(q);
    setSelectedMcqOption(null);
    setIsMcqAnswerRevealed(false);
  };

  const handleCopyModelAnswer = () => {
    const textToCopy = `CBSE GEOGRAPHY (SUBJECT CODE 029) MODEL ANSWER
Question: ${selectedQuestion.questionEn}
Marks: ${selectedQuestion.marks} Marks (${selectedQuestion.typology})
Book & Chapter: ${selectedQuestion.book} - ${selectedQuestion.chapter}

Official Marking Scheme:
${selectedQuestion.markingSchemeEn.join("\n")}

${selectedQuestion.diagramRequired ? `Mandatory Diagram Advice: ${selectedQuestion.diagramAdviceEn}\n` : ""}
Examiner Pitfall Warning: ${selectedQuestion.commonPitfallsEn}
${selectedQuestion.examinerRubricTipsEn ? `PGT Evaluator Tip: ${selectedQuestion.examinerRubricTipsEn}` : ""}`;

    navigator.clipboard?.writeText(textToCopy);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[1200] bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-5xl h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-100 select-none">
        {/* Header */}
        <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-base text-white">
                  {lang === "hi"
                    ? "सीबीएसई बोर्ड हल प्रश्न कोष एवं आधिकारिक अंकन योजना"
                    : "CBSE Solved Board Exam Vault & Official Marking Scheme"}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Subject Code 029
                </span>
                <span className="hidden sm:inline px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  1M MCQs • 3M Analytical • 5M Evaluative
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {lang === "hi"
                  ? "विगत 10 वर्षों के बोर्ड प्रश्न, अंकवार विभाजन, बहुविकल्पी प्रश्न तथा आरेख मार्गदर्शन"
                  : "10-Year Board Questions with Point-by-Point Marking Keys & Diagram Blueprints"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyModelAnswer}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs transition"
              title="Copy Model Answer"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{isCopied ? "Copied" : "Copy Answer"}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
              title="Close Vault"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === "hi" ? "प्रश्न या अध्याय खोजें..." : "Filter question or topic..."}
                className="pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 w-44 sm:w-56"
              />
            </div>

            {/* Grade Filter */}
            <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {(["all", "11", "12"] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGrade(g)}
                  className={`px-2.5 py-1 rounded-lg font-semibold uppercase text-[11px] transition ${
                    selectedGrade === g ? "bg-amber-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {g === "all" ? "All" : `Class ${g}`}
                </button>
              ))}
            </div>

            {/* Marks Filter (1M, 3M, 5M) */}
            <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {(["all", 1, 3, 5] as const).map((m) => (
                <button
                  key={String(m)}
                  onClick={() => setSelectedMarks(m)}
                  className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition ${
                    selectedMarks === m ? "bg-amber-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {m === "all" ? "All Marks" : m === 1 ? "1M (MCQ)" : `${m}M`}
                </button>
              ))}
            </div>
          </div>

          <span className="text-slate-400 text-xs font-mono">
            {filteredQuestions.length} Questions in Vault
          </span>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Column: Questions List */}
          <div className="w-full md:w-80 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 p-3 space-y-2 overflow-y-auto custom-scrollbar shrink-0">
            {filteredQuestions.map((item) => {
              const isSelected = selectedQuestion.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectQuestion(item)}
                  className={`w-full text-left p-3 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-amber-500/15 border-amber-500/50 shadow-md"
                      : "bg-slate-900 hover:bg-slate-850 border-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span
                      className={`px-2 py-0.5 rounded font-mono font-bold border text-[10px] ${
                        item.marks === 1
                          ? "bg-sky-500/15 text-sky-400 border-sky-500/30"
                          : item.marks === 3
                          ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                          : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                      }`}
                    >
                      Class {item.classGrade} · {item.marks}M
                    </span>
                    <span className="text-slate-400 text-[10px]">{item.typology}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-200 line-clamp-2">
                    {lang === "hi" ? item.questionHi : item.questionEn}
                  </h4>
                  <p className="text-[10px] text-slate-500 truncate">{item.chapter}</p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Question View, Interactive MCQ / Scheme & Diagram Rubric */}
          <div className="flex-1 p-5 overflow-y-auto custom-scrollbar space-y-4 bg-slate-900/40">
            {/* Question Card */}
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-mono font-bold border ${
                      selectedQuestion.marks === 1
                        ? "bg-sky-500/20 text-sky-300 border-sky-500/30"
                        : selectedQuestion.marks === 3
                        ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                        : "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                    }`}
                  >
                    {selectedQuestion.marks} Mark{selectedQuestion.marks > 1 ? "s" : ""} Board Question
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Class {selectedQuestion.classGrade} · {selectedQuestion.typology}
                  </span>
                  <span className="text-xs text-slate-500">
                    {selectedQuestion.marks === 1
                      ? "(Objective 1 Value Point)"
                      : selectedQuestion.marks === 3
                      ? "(80-100 Words · 3 Value Points)"
                      : "(120-150 Words · 5 Value Points + Diagram)"}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono">{selectedQuestion.book}</span>
              </div>

              <h3 className="text-sm font-bold text-white leading-relaxed">
                {lang === "hi" ? selectedQuestion.questionHi : selectedQuestion.questionEn}
              </h3>
              <p className="text-xs text-slate-400">{selectedQuestion.chapter}</p>

              {/* Interactive MCQ Options for 1-Mark Questions */}
              {selectedQuestion.marks === 1 && selectedQuestion.mcqOptions && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-semibold text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Select Option for Instant CBSE Verification:</span>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {selectedQuestion.mcqOptions.map((opt, idx) => {
                      const isSelected = selectedMcqOption === idx;
                      const isCorrect = idx === selectedQuestion.correctOptionIndex;

                      let btnStyle = "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700";
                      if (isMcqAnswerRevealed) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-950/40 border-emerald-500 text-emerald-300 font-bold";
                        } else if (isSelected && !isCorrect) {
                          btnStyle = "bg-rose-950/40 border-rose-500 text-rose-300";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            setSelectedMcqOption(idx);
                            setIsMcqAnswerRevealed(true);
                          }}
                          className={`w-full p-2.5 rounded-xl border text-xs text-left transition flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isMcqAnswerRevealed && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          {isMcqAnswerRevealed && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Official CBSE Marking Scheme Key */}
            <div className="p-4 bg-slate-900 border border-emerald-500/30 rounded-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {lang === "hi"
                      ? "सीबीएसई आधिकारिक अंकन योजना (Marking Key)"
                      : "Official CBSE Marking Scheme (Point-by-Point Key)"}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">
                  Full Marks: {selectedQuestion.marks}.0
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {(lang === "hi"
                  ? selectedQuestion.markingSchemeHi
                  : selectedQuestion.markingSchemeEn
                ).map((point, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-slate-300 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mandatory Diagram Requirement & Blueprint Guidance */}
            {selectedQuestion.diagramRequired && (
              <div className="p-4 bg-slate-900 border border-sky-500/30 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-sky-400 font-bold text-xs uppercase tracking-wider">
                  <PenTool className="w-4 h-4" />
                  <span>
                    {lang === "hi" ? "आरेख / रेखाचित्र अनिवार्य निर्देश (Diagram Blueprint)" : "Mandatory Diagram Blueprint & Sketch Advice"}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {lang === "hi"
                    ? selectedQuestion.diagramAdviceHi
                    : selectedQuestion.diagramAdviceEn}
                </p>
                <div className="text-[10px] text-sky-300/80 pt-1 border-t border-slate-800">
                  💡 Note: In CBSE 5-mark evaluative questions, 1.0 to 1.5 marks are reserved for well-labeled sketches, flowcharts, or geographic maps.
                </div>
              </div>
            )}

            {/* PGT Senior Evaluator Secret Tips */}
            {selectedQuestion.examinerRubricTipsEn && (
              <div className="p-3.5 bg-slate-950 border border-purple-500/30 rounded-xl space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-[11px] uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PGT Senior Examiner Rubric Insight:</span>
                </div>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {lang === "hi" ? selectedQuestion.examinerRubricTipsHi : selectedQuestion.examinerRubricTipsEn}
                </p>
              </div>
            )}

            {/* Common Student Pitfalls & Mark Loss Warnings */}
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-2 text-xs">
              <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>
                  {lang === "hi"
                    ? "सामान्य त्रुटियां जहाँ छात्र अंक गंवाते हैं (Examiner Warnings)"
                    : "Common Pitfalls Where Students Lose Marks"}
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {lang === "hi"
                  ? selectedQuestion.commonPitfallsHi
                  : selectedQuestion.commonPitfallsEn}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
