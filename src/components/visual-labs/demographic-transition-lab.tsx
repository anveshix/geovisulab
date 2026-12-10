"use client";

import React, { useState } from "react";
import {
  Users,
  TrendingUp,
  BarChart3,
  X,
  Sparkles,
  Info,
  Globe,
  Award,
} from "lucide-react";

interface DemographicTransitionLabProps {
  onClose: () => void;
  lang?: "en" | "hi";
}

type DtmStage = 1 | 2 | 3 | 4 | 5;

interface StageInfo {
  stage: DtmStage;
  titleEn: string;
  titleHi: string;
  birthRate: number;
  deathRate: number;
  naturalIncrease: number;
  pyramidShape: "Expanding (Triangular)" | "Stationary (Bell)" | "Constrictive (Tapered)";
  examplesEn: string;
  examplesHi: string;
  characteristicsEn: string;
  characteristicsHi: string;
  ncertFocus: string;
}

const DTM_STAGES: Record<DtmStage, StageInfo> = {
  1: {
    stage: 1,
    titleEn: "Stage I: High Fluctuating / Stationary",
    titleHi: "प्रथम चरण: उच्च स्थिर अवस्था",
    birthRate: 38,
    deathRate: 36,
    naturalIncrease: 2,
    pyramidShape: "Expanding (Triangular)",
    examplesEn: "Rainforest indigenous tribes, global pre-industrial era (prior to 1800s).",
    examplesHi: "अमेजन वर्षावन की जनजातियां, 18वीं शताब्दी से पूर्व का सम्पूर्ण विश्व।",
    characteristicsEn:
      "High birth and high death rates. Primitive subsistence agriculture, low life expectancy, high infant mortality, negligible population growth.",
    characteristicsHi:
      "उच्च जन्म दर एवं उच्च मृत्यु दर। जीवन निर्वाह कृषि, निम्न जीवन प्रत्याशा, स्वास्थ्य सेवाओं का अभाव।",
    ncertFocus: "Class XII Ch 2: High fertility compensated high mortality from epidemics.",
  },
  2: {
    stage: 2,
    titleEn: "Stage II: Early Expanding (Population Explosion)",
    titleHi: "द्वितीय चरण: आरंभिक विस्तार (जनसंख्या विस्फोट)",
    birthRate: 36,
    deathRate: 14,
    naturalIncrease: 22,
    pyramidShape: "Expanding (Triangular)",
    examplesEn: "Nigeria, Uganda, Niger, Bangladesh (historically).",
    examplesHi: "नाइजीरिया, युगांडा, नाइजर, सूडान।",
    characteristicsEn:
      "Death rate drops sharply due to modern sanitation, antibiotics, and clean drinking water. Birth rate remains stubbornly high. Massive demographic expansion.",
    characteristicsHi:
      "महामारियों पर नियंत्रण व स्वास्थ्य सुधारों से मृत्यु दर में तीव्र गिरावट, परंतु जन्म दर उच्च बनी रहती है। भारी जनसंख्या वृद्धि।",
    ncertFocus: "Class XII Ch 2: Wide base triangular age-sex pyramid with high youth dependency.",
  },
  3: {
    stage: 3,
    titleEn: "Stage III: Late Expanding (Demographic Dividend)",
    titleHi: "तृतीय चरण: उत्तर विस्तार (जनांकिकीय लाभांश)",
    birthRate: 20,
    deathRate: 8,
    naturalIncrease: 12,
    pyramidShape: "Stationary (Bell)",
    examplesEn: "India, Mexico, Brazil, China.",
    examplesHi: "भारत, मैक्सिको, ब्राजील, चीन।",
    characteristicsEn:
      "Birth rate declines steadily due to female education, urbanization, and family planning. Peak working-age demographic dividend.",
    characteristicsHi:
      "महिला साक्षरता, नगरीकरण तथा परिवार नियोजन से जन्म दर घटती है। कार्यशील जनसंख्या (15-59 वर्ष) का बाहुल्य।",
    ncertFocus: "Class XII Ch 2: Expanding middle cohorts with narrowing base.",
  },
  4: {
    stage: 4,
    titleEn: "Stage IV: Low Fluctuating / Stationary",
    titleHi: "चतुर्थ चरण: निम्न स्थिर अवस्था",
    birthRate: 11,
    deathRate: 10,
    naturalIncrease: 1,
    pyramidShape: "Stationary (Bell)",
    examplesEn: "United States, Australia, United Kingdom, Canada.",
    examplesHi: "संयुक्त राज्य अमेरिका, ऑस्ट्रेलिया, ब्रिटेन, कनाडा।",
    characteristicsEn:
      "Both birth and death rates balance at low levels. Highly urbanized, industrialized service economy. Stable or near-zero population growth.",
    characteristicsHi:
      "जन्म एवं मृत्यु दर दोनों निम्न स्तर पर संतुलित। उच्च नगरीकृत समाज, स्थिर जनसंख्या वृद्धि।",
    ncertFocus: "Class XII Ch 2: Bell-shaped population pyramid with tapered top.",
  },
  5: {
    stage: 5,
    titleEn: "Stage V: Declining / Natural Shrinkage",
    titleHi: "पंचम चरण: ह्रासमान अवस्था (ऋणात्मक वृद्धि)",
    birthRate: 7,
    deathRate: 11,
    naturalIncrease: -4,
    pyramidShape: "Constrictive (Tapered)",
    examplesEn: "Japan, Germany, Italy, South Korea.",
    examplesHi: "जापान, जर्मनी, इटली, दक्षिण कोरिया।",
    characteristicsEn:
      "Crude birth rate dips below death rate. Severe aging population (silver tsunami), shrinking workforce, high elderly dependency ratio.",
    characteristicsHi:
      "जन्म दर मृत्यु दर से भी कम हो जाती है। वृद्ध जनसंख्या का उच्च अनुपात, श्रमशक्ति में कमी।",
    ncertFocus: "Class XII Ch 2: Narrow base and bulging top (Constrictive Pyramid).",
  },
};

export default function DemographicTransitionLab({
  onClose,
  lang = "en",
}: DemographicTransitionLabProps) {
  const [activeStage, setActiveStage] = useState<DtmStage>(3);
  const info = DTM_STAGES[activeStage];

  // Simulated Age-Sex Cohort Percentages based on stage
  const getCohorts = (st: DtmStage) => {
    switch (st) {
      case 1:
      case 2:
        // Broad base, narrow top
        return [
          { age: "80+", male: 1.2, female: 1.5 },
          { age: "60-79", male: 3.8, female: 4.2 },
          { age: "40-59", male: 8.5, female: 8.8 },
          { age: "20-39", male: 15.2, female: 15.0 },
          { age: "0-19", male: 25.8, female: 26.0 },
        ];
      case 3:
        // Bell shape
        return [
          { age: "80+", male: 2.5, female: 3.2 },
          { age: "60-79", male: 7.2, female: 8.0 },
          { age: "40-59", male: 14.5, female: 14.2 },
          { age: "20-39", male: 18.0, female: 17.5 },
          { age: "0-19", male: 17.2, female: 16.7 },
        ];
      case 4:
        // Even column
        return [
          { age: "80+", male: 4.2, female: 5.5 },
          { age: "60-79", male: 12.0, female: 12.8 },
          { age: "40-59", male: 15.5, female: 15.2 },
          { age: "20-39", male: 14.2, female: 13.8 },
          { age: "0-19", male: 11.5, female: 11.0 },
        ];
      case 5:
        // Constrictive base
        return [
          { age: "80+", male: 6.8, female: 9.5 },
          { age: "60-79", male: 16.5, female: 17.2 },
          { age: "40-59", male: 15.0, female: 14.8 },
          { age: "20-39", male: 11.2, female: 10.8 },
          { age: "0-19", male: 7.8, female: 7.4 },
        ];
    }
  };

  const cohorts = getCohorts(activeStage);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide">
                {lang === "hi"
                  ? "जनांकिकीय संक्रमण एवं आयु-लिंग पिरामिड"
                  : "Demographic Transition & Population Pyramid Lab"}
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Class XII · Ch 2
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "वारन थॉम्पसन मॉडल · 5 चरण · प्राकृतिक जनसंख्या वृद्धि एवं निर्भरता अनुपात"
                : "Warren Thompson Model · 5 Stages · Natural Increase & Age-Sex Structure"}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition"
          title="Close Lab"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Column: Interactive Graph & Pyramid */}
        <div className="flex-1 flex flex-col p-4 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto custom-scrollbar">
          {/* Stage Selector Buttons */}
          <div className="grid grid-cols-5 gap-1.5 p-1.5 bg-slate-900 rounded-2xl border border-slate-800 mb-4 shrink-0 text-xs font-semibold">
            {([1, 2, 3, 4, 5] as DtmStage[]).map((st) => (
              <button
                key={st}
                onClick={() => setActiveStage(st)}
                className={`py-2 px-1 rounded-xl transition text-center ${
                  activeStage === st
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <span>Stage {st}</span>
              </button>
            ))}
          </div>

          {/* Demographic Metrics Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 shrink-0 text-xs">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-400 font-mono uppercase">Crude Birth Rate (CBR)</span>
              <p className="text-base font-bold text-emerald-400">{info.birthRate} / 1,000</p>
            </div>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-400 font-mono uppercase">Crude Death Rate (CDR)</span>
              <p className="text-base font-bold text-rose-400">{info.deathRate} / 1,000</p>
            </div>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-400 font-mono uppercase">Natural Increase Rate</span>
              <p className="text-base font-bold text-cyan-400">
                {info.naturalIncrease > 0 ? `+${info.naturalIncrease}` : info.naturalIncrease} / 1,000
              </p>
            </div>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-400 font-mono uppercase">Pyramid Geometry</span>
              <p className="text-xs font-bold text-amber-400 truncate">{info.pyramidShape.split(" ")[0]}</p>
            </div>
          </div>

          {/* SVG Demographic Transition Model Curve */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 mb-4 shrink-0">
            <div className="flex justify-between items-center mb-2 text-xs">
              <span className="font-bold text-slate-200">5-Stage DTM Curve (थॉम्पसन वक्र)</span>
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2.5 h-1 bg-emerald-400 inline-block rounded" /> Birth Rate
                </span>
                <span className="flex items-center gap-1 text-rose-400">
                  <span className="w-2.5 h-1 bg-rose-400 inline-block rounded" /> Death Rate
                </span>
              </div>
            </div>

            <svg viewBox="0 0 500 160" className="w-full h-36">
              {/* Axes */}
              <line x1="40" y1="130" x2="480" y2="130" stroke="#334155" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="130" stroke="#334155" strokeWidth="1.5" />

              {/* Stage dividers */}
              {[120, 210, 300, 390].map((x, i) => (
                <line key={i} x1={x} y1="20" x2={x} y2="130" stroke="#1e293b" strokeDasharray="4 4" />
              ))}

              {/* Stage Labels */}
              <text x="80" y="145" textAnchor="middle" fill="#64748b" fontSize="10">Stage 1</text>
              <text x="165" y="145" textAnchor="middle" fill="#64748b" fontSize="10">Stage 2</text>
              <text x="255" y="145" textAnchor="middle" fill="#64748b" fontSize="10">Stage 3</text>
              <text x="345" y="145" textAnchor="middle" fill="#64748b" fontSize="10">Stage 4</text>
              <text x="435" y="145" textAnchor="middle" fill="#64748b" fontSize="10">Stage 5</text>

              {/* Birth Rate Curve (Green) */}
              <path
                d="M 40,35 Q 120,35 180,40 T 300,85 T 390,110 T 480,122"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />

              {/* Death Rate Curve (Red) */}
              <path
                d="M 40,38 Q 120,40 180,95 T 300,110 T 390,110 T 480,110"
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2.5"
              />

              {/* Active Stage Indicator Box */}
              {(() => {
                const positions = { 1: 40, 2: 120, 3: 210, 4: 300, 5: 390 };
                const widths = { 1: 80, 2: 90, 3: 90, 4: 90, 5: 90 };
                return (
                  <rect
                    x={positions[activeStage]}
                    y="18"
                    width={widths[activeStage]}
                    height="115"
                    fill="#f59e0b"
                    fillOpacity="0.12"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    rx="6"
                  />
                );
              })()}
            </svg>
          </div>

          {/* Interactive Population Pyramid Stage */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex-1">
            <div className="flex justify-between items-center mb-3 text-xs">
              <span className="font-bold text-slate-200">
                {lang === "hi" ? "आयु-लिंग संरचना पिरामिड" : "Age-Sex Population Pyramid"}
              </span>
              <span className="text-[11px] text-amber-400 font-mono">{info.pyramidShape}</span>
            </div>

            <div className="space-y-2 text-xs">
              {cohorts.map((c, i) => (
                <div key={i} className="flex items-center gap-2 font-mono text-[11px]">
                  {/* Male Bar (Cyan) */}
                  <div className="flex-1 flex justify-end items-center">
                    <span className="text-slate-400 mr-2 text-[10px]">{c.male}%</span>
                    <div
                      className="h-4 bg-cyan-500/80 rounded-l"
                      style={{ width: `${c.male * 3.2}%` }}
                    />
                  </div>

                  {/* Age Cohort Label */}
                  <span className="w-14 text-center font-bold text-slate-300 shrink-0">
                    {c.age}
                  </span>

                  {/* Female Bar (Rose) */}
                  <div className="flex-1 flex justify-start items-center">
                    <div
                      className="h-4 bg-rose-500/80 rounded-r"
                      style={{ width: `${c.female * 3.2}%` }}
                    />
                    <span className="text-slate-400 ml-2 text-[10px]">{c.female}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-3 pt-2 border-t border-slate-800">
              <span>← Male (%)</span>
              <span>Age Cohort</span>
              <span>Female (%) →</span>
            </div>
          </div>
        </div>

        {/* Right Column: NCERT Pedagogy, Case Studies & Exam Keys */}
        <div className="w-full md:w-80 bg-slate-900/60 p-4 space-y-4 overflow-y-auto custom-scrollbar shrink-0 text-xs">
          <div className="p-4 bg-slate-900 border border-amber-500/30 rounded-2xl space-y-2">
            <span className="font-bold text-amber-400 text-sm">
              {lang === "hi" ? info.titleHi : info.titleEn}
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {lang === "hi" ? info.characteristicsHi : info.characteristicsEn}
            </p>
          </div>

          <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono">Representative Countries:</span>
            <p className="text-slate-200 font-semibold text-[11px]">
              {lang === "hi" ? info.examplesHi : info.examplesEn}
            </p>
          </div>

          <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1.5">
            <span className="font-bold text-amber-300 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> CBSE Board Focus Note:
            </span>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {info.ncertFocus}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
